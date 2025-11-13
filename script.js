document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('speed-slider');
    const catTailSvg = document.querySelector('.cat-tail-svg'); 

    // 슬라이더 값 변화를 감지하여 CSS 변수 업데이트 및 꼬리 애니메이션 속도 제어
    const updateSliderAndTail = (sliderValue) => {
        // 꼬리 애니메이션 속도 계산 (슬라이더 값이 높을수록 빨라짐)
        const duration = (110 - sliderValue) / 100 + 0.1; 
        catTailSvg.style.animationDuration = `${duration.toFixed(2)}s`;

        // 슬라이더 채움색을 위한 CSS 변수 업데이트 (다홍색 채우기)
        // 슬라이더 min(10) ~ max(100) 값을 0% ~ 100% 범위로 변환
        const fillPercentage = ((sliderValue - slider.min) / (slider.max - slider.min)) * 100;
        slider.style.setProperty('--fill-percentage', `${fillPercentage}%`);
    };

    // 이벤트 리스너 설정
    slider.addEventListener('input', (event) => {
        updateSliderAndTail(event.target.value);
    });

    // 초기 로드 시 설정
    updateSliderAndTail(slider.value);
});