/* ========================================
   求職者登録フォーム - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 要素取得
  const form = document.getElementById('registrationForm');
  const steps = document.querySelectorAll('.step');
  const progressContainer = document.querySelector('.progress-container');
  const progressFill = document.getElementById('progressFill');
  const currentStepEl = document.getElementById('currentStep');
  const totalStepsEl = document.getElementById('totalSteps');
  const formTitle = document.getElementById('formTitle');
  const header = document.querySelector('.header');
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const navButtons = document.getElementById('navButtons');
  const finishBtn = document.getElementById('finishBtn');
  const continueBtn = document.getElementById('continueBtn');

  // ステップ定義
  // 応募・会員登録: 1, 2, 3, 4 → 4.1（確認画面）→ 4.5（完了画面）
  // プロフィール入力: 5, 6, 7, 8, 9
  const registrationSteps = [1, 2, 3, 4, 4.1];
  const profileSteps = [5, 6, 7, 8, 9];
  const allSteps = [...registrationSteps, 4.5, ...profileSteps];

  // 状態管理
  let currentStep = 1;
  let currentSection = 'registration';

  // 初期化
  init();

  function init() {
    populateSelects();
    showStep(currentStep);
    updateUI();
  }

  // セレクトボックスの選択肢を生成
  function populateSelects() {
    const currentYear = new Date().getFullYear();

    // 生年月日（年）
    const birthYearSelect = document.querySelector('[name="birthYear"]');
    for (let year = currentYear - 18; year >= currentYear - 80; year--) {
      birthYearSelect.add(new Option(`${year}年`, year));
    }

    // 生年月日（月）
    const birthMonthSelect = document.querySelector('[name="birthMonth"]');
    for (let month = 1; month <= 12; month++) {
      birthMonthSelect.add(new Option(`${month}月`, month));
    }

    // 生年月日（日）
    const birthDaySelect = document.querySelector('[name="birthDay"]');
    for (let day = 1; day <= 31; day++) {
      birthDaySelect.add(new Option(`${day}日`, day));
    }

    // 都道府県
    const prefectures = [
      '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
      '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
      '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県',
      '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県',
      '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県',
      '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県',
      '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県'
    ];

    const prefectureSelect = document.querySelector('[name="prefecture"]');
    prefectures.forEach(pref => {
      prefectureSelect.add(new Option(pref, pref));
    });

    // 希望勤務地（複数選択）
    const desiredLocationSelect = document.querySelector('[name="desiredLocation"]');
    prefectures.forEach(pref => {
      desiredLocationSelect.add(new Option(pref, pref));
    });

    // 年選択
    const yearSelects = document.querySelectorAll(
      '[name="workStartYear"], [name="workEndYear"], [name="enrollYear"], [name="graduateYear"], [name="licenseYear"]'
    );
    yearSelects.forEach(select => {
      for (let year = currentYear; year >= currentYear - 50; year--) {
        select.add(new Option(`${year}年`, year));
      }
    });

    // 月選択
    const monthSelects = document.querySelectorAll(
      '[name="workStartMonth"], [name="workEndMonth"], [name="enrollMonth"], [name="graduateMonth"], [name="licenseMonth"]'
    );
    monthSelects.forEach(select => {
      for (let month = 1; month <= 12; month++) {
        select.add(new Option(`${month}月`, month));
      }
    });

    // 日選択（免許取得）
    const licenseDaySelect = document.querySelector('[name="licenseDay"]');
    for (let day = 1; day <= 31; day++) {
      licenseDaySelect.add(new Option(`${day}日`, day));
    }
  }

  // ステップ表示
  function showStep(stepNumber) {
    steps.forEach(step => {
      step.classList.remove('active');
      if (parseFloat(step.dataset.step) === stepNumber) {
        step.classList.add('active');
      }
    });
  }

  // UI更新
  function updateUI() {
    // セクション判定
    if (currentStep <= 4.1) {
      currentSection = 'registration';
    } else if (currentStep === 4.5) {
      currentSection = 'complete';
    } else {
      currentSection = 'profile';
    }

    // タイトル更新
    if (currentSection === 'registration') {
      formTitle.textContent = '応募・会員登録';
      header.classList.remove('profile');
    } else if (currentSection === 'profile') {
      formTitle.textContent = 'プロフィール入力';
      header.classList.add('profile');
    }

    // プログレスバー更新
    if (currentSection === 'registration') {
      progressContainer.classList.remove('progress-hidden');
      // STEP4.1（確認画面）もSTEP4として扱う
      const displayStep = currentStep === 4.1 ? 4 : currentStep;
      const progress = (displayStep / 4) * 100;
      progressFill.style.width = `${progress}%`;
      currentStepEl.textContent = displayStep;
      totalStepsEl.textContent = '4';
    } else if (currentSection === 'complete') {
      progressContainer.classList.add('progress-hidden');
    } else if (currentSection === 'profile') {
      progressContainer.classList.remove('progress-hidden');
      const profileStepIndex = currentStep - 4;
      const progress = (profileStepIndex / 5) * 100;
      progressFill.style.width = `${progress}%`;
      currentStepEl.textContent = profileStepIndex;
      totalStepsEl.textContent = '5';
    }

    // ナビゲーションボタン更新
    if (currentStep === 4.5) {
      navButtons.style.display = 'none';
    } else {
      navButtons.style.display = 'flex';
      backBtn.disabled = currentStep === 1;

      // ボタンテキスト・表示切り替え
      if (currentStep === 4) {
        // STEP4 → 確認画面へ
        nextBtn.textContent = '確認画面へ';
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
      } else if (currentStep === 4.1) {
        // STEP4.1（確認画面）→ 応募する
        nextBtn.style.display = 'none';
        submitBtn.textContent = '応募する';
        submitBtn.style.display = 'block';
        submitBtn.className = 'btn btn-next'; // 青色ボタン
      } else if (currentStep === 9) {
        // STEP9 → 保存する
        nextBtn.style.display = 'none';
        submitBtn.textContent = '保存する';
        submitBtn.style.display = 'block';
        submitBtn.className = 'btn btn-submit'; // 緑色ボタン
      } else {
        nextBtn.textContent = '次へ';
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
      }
    }
  }

  // 必須項目のバリデーション
  function validateCurrentStep() {
    const stepEl = document.querySelector(`.step[data-step="${currentStep}"]`);
    if (!stepEl) return true;

    let isValid = true;

    // テキスト・セレクトの必須チェック
    const requiredInputs = stepEl.querySelectorAll(
      'input[required]:not([type="radio"]), select[required], textarea[required]'
    );
    requiredInputs.forEach(input => {
      if (!input.value) {
        isValid = false;
        input.style.borderColor = 'var(--error)';
      } else {
        input.style.borderColor = '';
      }
    });

    // ラジオボタンの必須チェック
    const requiredRadios = stepEl.querySelectorAll('input[type="radio"][required]');
    const requiredGroupNames = new Set();
    requiredRadios.forEach(radio => requiredGroupNames.add(radio.name));

    requiredGroupNames.forEach(groupName => {
      const groupRadios = stepEl.querySelectorAll(`input[type="radio"][name="${groupName}"]`);
      let groupChecked = false;
      groupRadios.forEach(radio => {
        if (radio.checked) groupChecked = true;
      });
      if (!groupChecked) isValid = false;
    });

    return isValid;
  }

  // 次のステップを取得
  function getNextStep() {
    const currentIndex = allSteps.indexOf(currentStep);
    if (currentIndex < allSteps.length - 1) {
      return allSteps[currentIndex + 1];
    }
    return currentStep;
  }

  // 前のステップを取得
  function getPrevStep() {
    const currentIndex = allSteps.indexOf(currentStep);
    if (currentIndex > 0) {
      return allSteps[currentIndex - 1];
    }
    return currentStep;
  }

  // 次へボタン
  nextBtn.addEventListener('click', () => {
    if (!validateCurrentStep()) {
      alert('必須項目を入力してください');
      return;
    }

    currentStep = getNextStep();
    showStep(currentStep);
    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 戻るボタン
  backBtn.addEventListener('click', () => {
    currentStep = getPrevStep();
    showStep(currentStep);
    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 応募する / 保存する ボタン
  submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    if (currentStep === 4.1) {
      // 確認画面から応募完了画面へ
      currentStep = 4.5;
      showStep(currentStep);
      updateUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentStep === 9) {
      // プロフィール保存
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      console.log('送信データ:', data);
      alert('プロフィールを保存しました！');
    }
  });

  // 完了画面 - マイページへ
  finishBtn.addEventListener('click', () => {
    alert('マイページへ移動します。\n（デモのため実際の遷移はありません）');
  });

  // 完了画面 - プロフィール入力へ進む
  continueBtn.addEventListener('click', () => {
    currentStep = 5;
    showStep(currentStep);
    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // フォーム送信防止（Enterキー対策）
  form.addEventListener('submit', (e) => {
    e.preventDefault();
  });
});
