import apiClient from './axios';

// 기존 페이지들이 userApi에서 가져다 쓰고 있어서 그대로 내보낸다.
export { AUTH_TOKEN_KEY, setAuthToken, removeAuthToken } from './authToken';

export async function getMyProfile() {
  const response = await apiClient.get('/users/me');

  return response.data.data;
}

export async function getMyClubs({ page = 1, limit = 6 } = {}) {
  const response = await apiClient.get('/users/me/clubs', {
    params: {
      page,
      limit,
    },
  });

  return response.data.data;
}

export async function getMyFavoriteClubs({ page = 1, limit = 6 } = {}) {
  const response = await apiClient.get('/users/me/favorites', {
    params: {
      page,
      limit,
    },
  });

  return response.data.data;
}

export async function getMyReviews({ page = 1, limit = 6 } = {}) {
  const response = await apiClient.get('/users/me/reviews', {
    params: {
      page,
      limit,
    },
  });

  return response.data.data;
}

export async function deleteFavoriteClub(clubId) {
  const response = await apiClient.delete(`/clubs/${clubId}/favorites`);

  return response.data.data;
}

export async function addFavoriteClub(clubId) {
  const response = await apiClient.post(`/clubs/${clubId}/favorites`);

  return response.data.data;
}

export async function getFavoriteStatus(clubId) {
  const response = await apiClient.get(`/clubs/${clubId}/favorites`);

  return response.data.data;
}

export async function verifyMyPassword(password) {
  const response = await apiClient.post('/users/me/password/verify', {
    password,
  });

  return response.data.data;
}

export async function changeMyPassword({
  currentPassword,
  newPassword,
}) {
  const response = await apiClient.patch('/users/me/password', {
    currentPassword,
    newPassword,
  });

  return response.data.data;
}

export async function deleteMyAccount() {
  const response = await apiClient.delete('/users/me');

  return response.data.data;
}
