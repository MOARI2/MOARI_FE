//등록, 수정 페이지에 들어갈 모집중, 모집 마감 버튼(+datePicker) 필터버튼, 
// 실제 사용은  <RecruitStatusSection /> 이것만 들어가면 되고 위치 조정만 해주시면 될겁니다!

import { useState } from 'react';

import RecruitStatusFilterButton from '../../common/Button/FilterButton/RecruitStatusFilterButton';

import RecruitDatePickerModal
  from '../../common/DatePicker/RecruitDatePickerModal';

function RecruitStatusSection({
  onChange,
  initialValue,
}) {
  const getStatFromInitialValue = (value) =>
    value?.isRecruiting ? '모집중' : '마감';

  const [selectedStat, setSelectedStat]
    = useState(() => getStatFromInitialValue(initialValue));

  const [isOpen, setIsOpen]
    = useState(false);

  // 부모가 initialValue를 나중에 넘겨주는 경우(수정 페이지에서 API 응답 후)
  // useEffect 대신 렌더 중에 비교해서 상태를 맞춘다. (react.dev "You Might Not Need an Effect")
  const [prevInitialValue, setPrevInitialValue]
    = useState(initialValue);

  if (initialValue !== prevInitialValue) {
    setPrevInitialValue(initialValue);

    if (initialValue) {
      setSelectedStat(getStatFromInitialValue(initialValue));
    }
  }

  return (
    <div
        style={{
            position: 'relative',
            display: 'inline-block',
        }}>

      <div
        style={{
          display: 'flex',
          gap: '10px',
        }}
      >

        <RecruitStatusFilterButton
          status="모집중"
          isActive={selectedStat === '모집중'}
          
          onClick={() => {
            setSelectedStat('모집중');

            setIsOpen(true);
          }}
        />

        <RecruitStatusFilterButton
          status="마감"
          isActive={selectedStat === '마감'}
          
          onClick={() => {
            setSelectedStat('마감');

            setIsOpen(false);

            onChange?.({
              isRecruiting: false,
              recruitStartAt: null,
              recruitEndAt: null,
            });
          }}
        />

      </div>

      {isOpen && (
        <RecruitDatePickerModal
          onClose={() =>
            setIsOpen(false)
          }

          onApply={(range) => {
            setIsOpen(false);

            onChange?.({
              isRecruiting: true,
              recruitStartAt: range.startDate,
              recruitEndAt: range.endDate,
            });
          }}
        />
      )}

    </div>
  );
}

export default RecruitStatusSection;

