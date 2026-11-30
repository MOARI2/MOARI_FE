#!/usr/bin/env bash
set -euo pipefail

project_id='moari-gke-lab'
cluster='moari-gke'
region='asia-northeast3'
namespace='default'
image_tag="${1:-eunsolee/moari-frontend:latest}"
diagnostics_dir="${DIAGNOSTICS_DIR:-./fe-deploy-diagnostics}"

if [[ "$image_tag" == *REPLACE_WITH_FE_IMAGE* || "$image_tag" == *:TAG ]]; then
  echo 'FE 이미지 태그가 필요합니다. 예: eunsolee/moari-frontend:develop-1' >&2
  exit 2
fi

gcloud config set project "$project_id"
gcloud container clusters get-credentials "$cluster" --region "$region" --project "$project_id"

mkdir -p "$diagnostics_dir"
if ! kubectl -n "$namespace" get deployment moari-backend >/dev/null 2>&1; then
  echo 'moari-backend Deployment를 찾을 수 없습니다.' >&2
  exit 3
fi
kubectl -n "$namespace" get deployment moari-backend service/moari-backend \
  -o wide | tee "$diagnostics_dir/backend-status.txt"

manifest='k8s/frontend.yaml'
default_image='eunsolee/moari-frontend:latest'
if [[ "$(grep -oF "$default_image" "$manifest" | wc -l)" -ne 1 ]]; then
  echo "기본 FE 이미지가 정확히 1개가 아니어서 배포를 중단합니다: $manifest" >&2
  exit 5
fi

rendered_manifest=$(sed "s#${default_image}#${image_tag}#g" "$manifest")
if ! grep -qF "image: ${image_tag}" <<< "$rendered_manifest"; then
  echo "FE 이미지 치환에 실패했습니다: ${image_tag}" >&2
  exit 5
fi
printf '%s\n' "$rendered_manifest" | kubectl -n "$namespace" apply -f -

if ! kubectl -n "$namespace" rollout status deployment/moari-frontend --timeout=180s; then
  kubectl -n "$namespace" describe deployment moari-frontend > "$diagnostics_dir/frontend-describe.txt" || true
  kubectl -n "$namespace" get events --sort-by=.lastTimestamp > "$diagnostics_dir/events.txt" || true
  kubectl -n "$namespace" logs deployment/moari-frontend --all-containers --tail=200 > "$diagnostics_dir/frontend-logs.txt" || true
  exit 4
fi

kubectl -n "$namespace" get deployment,service,pods -l app=moari-frontend

if ! kubectl -n "$namespace" wait --for=condition=Ready pod -l app=moari-frontend --timeout=180s; then
  kubectl -n "$namespace" describe deployment moari-frontend > "$diagnostics_dir/frontend-describe.txt" || true
  kubectl -n "$namespace" get events --sort-by=.lastTimestamp > "$diagnostics_dir/events.txt" || true
  kubectl -n "$namespace" logs deployment/moari-frontend --all-containers --tail=200 > "$diagnostics_dir/frontend-logs.txt" || true
  exit 4
fi

kubectl -n "$namespace" describe deployment moari-frontend > "$diagnostics_dir/frontend-describe.txt"
kubectl -n "$namespace" get events --sort-by=.lastTimestamp > "$diagnostics_dir/events.txt"
