import "./ComparisonCard.css";

import CategoryBadge from "../../common/Badge/CategoryBadge/CategoryBadge";
import RecruitStatusBadge from "../../common/Badge/RecruitStatusBadge/RecruitStatusBadge";


const ComparisonCard = ({ club }) => {
  if (!club) {
    return null;
  }


  // ==================================================
  // 기본 정보
  // ==================================================

  const clubName =
    club.clubName ??
    club.name ??
    "-";

  const profileImageUrl =
    club.profileImageUrl ??
    club.profileImage ??
    "";

  const categoryName =
    club.categoryName ??
    club.category?.name ??
    club.category ??
    "기타";


  // ==================================================
  // 모집 상태
  // 상세페이지와 동일하게 날짜 기준으로 판단
  // ==================================================

  const recruitStartDate =
    club.recruitStartAt ??
    club.recruitPeriod?.start;

  const recruitEndDate =
    club.recruitEndAt ??
    club.recruitPeriod?.end;


  const getRecruitStatusByDate = (
    startDate,
    endDate
  ) => {
    if (!startDate || !endDate) {
      return "마감";
    }

    const now = new Date();

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return "마감";
    }

    end.setHours(23, 59, 59, 999);

    return now >= start && now <= end
      ? "모집중"
      : "마감";
  };


  const statusToDisplay =
    getRecruitStatusByDate(
      recruitStartDate,
      recruitEndDate
    );


  // ==================================================
  // 렌더링
  // ==================================================

  return (
    <div className="comparison-card">

      <div className="comparison-card__top">

        {/* 이미지 */}
        <div className="comparison-card__image">
          {profileImageUrl ? (
            <img
              src={profileImageUrl}
              alt={`${clubName} 프로필`}
            />
          ) : (
            <span>IMG</span>
          )}
        </div>


        {/* 오른쪽 배지 */}
        <div className="comparison-card__badges">

          <CategoryBadge>
            {categoryName}
          </CategoryBadge>

          <RecruitStatusBadge
            status={statusToDisplay}
          />

        </div>


        {/* 동아리 이름 */}
        <div className="comparison-card__name">
          {clubName}
        </div>

      </div>

    </div>
  );

};


export default ComparisonCard;