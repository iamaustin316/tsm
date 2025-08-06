import { g as gsapWithCSS, S as ScrollToPlugin, a as ScrollTrigger } from './gsap.js';
import { L as Lenis } from './lenis.js';
import { S as Swiper, N as Navigation, E as EffectCoverflow } from './swiper.js';

true&&(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
}());

//偵測是否為手機裝置
const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

gsapWithCSS.registerPlugin(ScrollToPlugin);

const nav = () => {
  let isOpen = false;
  const siteHeaderNavWrap = document.querySelector(".site-header__nav-wrap");
  const siteHeaderToggle = document.querySelector(".site-header__toggle");

  // 點擊切換按鈕的事件處理
  siteHeaderToggle?.addEventListener("click", () => {
    if (!isOpen) {
      siteHeaderToggle?.classList.add("active");
      siteHeaderNavWrap?.classList.add("active");
      isOpen = true;
    } else {
      siteHeaderToggle?.classList.remove("active");
      siteHeaderNavWrap?.classList.remove("active");
      isOpen = false;
    }
  });

  const siteHeaderButtonLinks = document.querySelectorAll(
    ".site-header__btn-link"
  );

  // 點擊導航連結的事件處理
  siteHeaderButtonLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const href = e.target?.getAttribute("href");
      if (href === null) return;
      if (isMobileDevice) {
        siteHeaderNavWrap?.classList.remove("active");
        siteHeaderToggle?.classList.remove("active");
        isOpen = false;
      }
      // 使用 GSAP 滾動到指定位置
      gsapWithCSS.to(window, {
        duration: 0.8,
        scrollTo: href,
        ease: "power4.inOut",
      });
    });
  });
};

const isMobile = isMobileDevice();

const section = () => {
  const sectionBlocks = document.querySelectorAll(".section-block");
  const siteHeaderButtonLinks = document.querySelectorAll(
    ".site-header__btn-link"
  );
  function activeNav(id) {
    siteHeaderButtonLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href === id) {
        link.classList.add("active");
      }
      if (id === "#remind" && link.classList.contains("btn-feature")) {
        link.classList.add("active");
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          activeNav(`#${entry.target.id}`);
        } else {
          entry.target.classList.remove("active");
        }
      });
    },
    {
      threshold: isMobile ? 0.4 : 0.3,
    }
  );

  sectionBlocks.forEach((section) => {
    observer.observe(section);
  });
};

// @ts-nocheck

gsapWithCSS.registerPlugin(ScrollTrigger);

// 網站所用到的常數
const CONSTANTS = {
  PHONE_REGEX: {
    tw: /^(09\d{8})$/,
    hk: /^(4|5|6|7|8|9)\d{7}$/,
    mo: /^(62|66|68)\d{6}$/,
  },
  COUNT_DOWN: 300,
};

// 網站所用到的DOM元素
const DOM = {
  reservationMCC: ".reservation-event-1__mcc",
  mccValue: "#mcc-value",
  reservationDropdown: ".reservation-event-1__dropdown",
  reservationDropdownItems: ".reservation-event-1__dropdown-item",
  reservationButtonSubmit: "#reservation-button-submit",
  privacy: "#privacy",
  modalButtonCloseAll: ".modal__btn-close",
  otpInput: "#otp-input",
  mobileInput: "#mobile-input",
  modalMobile: "#modal-mobile",
  modalError: "#modal-error",
  modalOTP: "#modal-otp",
  modalCustom: "#modal-custom",
  modalCustomMessage: "#modal-custom-message",
  modalComplete: "#modal-complete",
  reservationForm: "#reservation-form",
  reservationComplete: "#reservation-complete",
  reservationButtonSend: "#reservation-btn-send",
  indexButtonreservation: "#index-btn-reservation",
};

// 網站所用到的工具函數
const utils = {
  // 偵測如果有跳出視窗，則固定網頁
  checkDocumentFixed: (lenis) => {
    document.documentElement.classList.toggle("fixed");
    document.documentElement.classList.contains("fixed")
      ? lenis.stop()
      : lenis.start();
  },
  // 顯示手機號碼錯誤提示
  showMobileAlert: () => {
    const modalMobileAlert = document.querySelector(DOM.modalMobile);
    utils.checkDocumentFixed(window.lenis);
    modalMobileAlert?.classList.add("active");
  },
  // 顯示錯誤提示
  showErrorAlert: () => {
    const modalErrorAlert = document.querySelector(DOM.modalError);
    utils.checkDocumentFixed(window.lenis);
    modalErrorAlert?.classList.add("active");
  },
  // 顯示OTP碼錯誤或者是空值提示
  showOTPAlert: () => {
    const modalOTPAlert = document.querySelector(DOM.modalOTP);
    utils.checkDocumentFixed(window.lenis);
    modalOTPAlert?.classList.add("active");
  },
  // 顯示完成預約提示
  showCompleteAlert: () => {
    const modalCompleteAlert = document.querySelector(DOM.modalComplete);
    utils.checkDocumentFixed(window.lenis);
    modalCompleteAlert?.classList.add("active");
    utils.showComplete();
  },
  // 顯示完成預約的畫面
  showComplete: () => {
    const reservationForm = document.querySelector(DOM.reservationForm);
    const reservationComplete = document.querySelector(DOM.reservationComplete);
    reservationForm?.classList.add("hide");
    reservationComplete?.classList.add("show");
  },
  // 顯示自訂文字提示
  showCustomAlert: (message) => {
    const modalCustomAlert = document.querySelector(DOM.modalCustom);
    const modalCustomMessage = document.querySelector(DOM.modalCustomMessage);
    utils.checkDocumentFixed(window.lenis);
    modalCustomMessage.textContent = message;
    modalCustomAlert?.classList.add("active");
  },
  // 驗證台港澳手機號碼格式
  testPhoneNumber: (number, regex) => regex.test(number),
};

// 網站所用到的事件監聽器
const eventListeners = {
  // 首頁預約按鈕滾動至預約區塊
  scrollToReservation: (lenis) => {
    const indexButtonreservation = document.querySelector(
      DOM.indexButtonreservation
    );
    const reservation = document.querySelector("#reservation");

    indexButtonreservation?.addEventListener("click", () => {
      lenis.scrollTo(reservation, 0);
    });
  },
  // 選擇國碼
  reservation: () => {
    const reservationMCC = document.querySelector(DOM.reservationMCC);
    const mccValue = document.querySelector(DOM.mccValue);
    const reservationDropdown = document.querySelector(DOM.reservationDropdown);
    const reservationDropdownItems = document.querySelectorAll(
      DOM.reservationDropdownItems
    );
    const mobileInput = document.querySelector(DOM.mobileInput);

    // 下拉選單點擊事件將國碼寫入input和window.mcc
    reservationDropdownItems.forEach((item) => {
      item.addEventListener("click", () => {
        mobileInput.value = "";
        if (mccValue) {
          mccValue.textContent = `${item.dataset.country}+${item.dataset.number}`;
          window.mcc = item.dataset.number;
        }

        if (item.dataset.number === "886") {
          mobileInput?.setAttribute("maxlength", "10");
        } else {
          mobileInput?.setAttribute("maxlength", "8");
        }
        reservationDropdown?.classList.remove("active");
        reservationMCC?.classList.remove("active");
      });
    });

    // 開啟與關閉國碼下拉選單
    reservationMCC?.addEventListener("click", (e) => {
      if (e.target === reservationMCC) {
        reservationMCC.classList.toggle("active");
        reservationDropdown?.classList.toggle("active");
      }
    });
  },
  // 關閉所有提示視窗
  modals: (lenis) => {
    const modalButtonCloseAll = document.querySelectorAll(
      DOM.modalButtonCloseAll
    );

    modalButtonCloseAll.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const modal = e.target.closest(".modal");
        modal.classList.remove("active");
        utils.checkDocumentFixed(lenis);
      });
    });
  },
  // 預約表單送出
  reservationSubmit: () => {
    const reservationButtonSend = document.querySelector(
      DOM.reservationButtonSend
    );
    const reservationButtonSubmit = document.querySelector(
      DOM.reservationButtonSubmit
    );
    const mobileInput = document.querySelector(DOM.mobileInput);
    const otpInput = document.querySelector(DOM.otpInput);
    const privacy = document.querySelector(DOM.privacy);

    // 初始設定OTP輸入框為禁用狀態
    otpInput.disabled = true;
    // 初始設定發送按鈕為禁用狀態
    reservationButtonSend.disabled = true;

    let countdownTimer;
    // 倒數計時功能
    function startCountdown(button) {
      let timeLeft = CONSTANTS.COUNT_DOWN;
      const originalText = button.textContent;
      button.disabled = true;
      if (countdownTimer) {
        clearInterval(countdownTimer);
      }

      countdownTimer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        const formattedTime = `${minutes}:${seconds
          .toString()
          .padStart(2, "0")}`;
        button.textContent = formattedTime;

        if (timeLeft <= 0) {
          clearInterval(countdownTimer);
          button.textContent = originalText;
          button.disabled = false;
        }
        timeLeft--;
      }, 1000);
    }

    // 發送OTP碼按鈕點擊事件
    reservationButtonSend.addEventListener("click", () => {
      utils.showCustomAlert("OTP碼已發送至您的手機，請輸入OTP碼");
      otpInput.disabled = false;
      startCountdown(reservationButtonSend);
    });

    // 監聽OTP輸入框的變化
    // 20241114-移除輸入時自動驗證
    // otpInput.addEventListener("input", () => {
    //   if (otpInput.value.length === 6) {
    //     if (otpInput.value === "123456") {
    //       // 清除倒數計時
    //       if (countdownTimer) {
    //         clearInterval(countdownTimer);
    //       }
    //       otpInput.disabled = true;
    //       reservationButtonSend.disabled = true;
    //       reservationButtonSend.textContent = "驗證成功";
    //       return false;
    //     }
    //   }
    // });

    // 監聽電話號碼輸入框的變化
    mobileInput.addEventListener("input", () => {
      const isValidPhone =
        (window.mcc === "886" &&
          utils.testPhoneNumber(mobileInput.value, CONSTANTS.PHONE_REGEX.tw)) ||
        (window.mcc === "852" &&
          utils.testPhoneNumber(mobileInput.value, CONSTANTS.PHONE_REGEX.hk)) ||
        (window.mcc === "853" &&
          utils.testPhoneNumber(mobileInput.value, CONSTANTS.PHONE_REGEX.mo));

      // 根據電話號碼格式設定按鈕狀態
      reservationButtonSend.disabled = !isValidPhone;
    });

    // 監聽發送按鈕的點擊事件
    reservationButtonSubmit?.addEventListener("click", (e) => {
      e.preventDefault();

      // 驗證手機號碼和OTP碼是否正確
      if (mobileInput.value === "") {
        utils.showMobileAlert();
        return false;
      }

      // 驗證台港澳手機號碼格式
      if (
        (window.mcc === "886" &&
          !utils.testPhoneNumber(
            mobileInput.value,
            CONSTANTS.PHONE_REGEX.tw
          )) ||
        (window.mcc === "852" &&
          !utils.testPhoneNumber(
            mobileInput.value,
            CONSTANTS.PHONE_REGEX.hk
          )) ||
        (window.mcc === "853" &&
          !utils.testPhoneNumber(mobileInput.value, CONSTANTS.PHONE_REGEX.mo))
      ) {
        utils.showMobileAlert();
        return false;
      }

      // 驗證OTP碼是否為空值
      if (otpInput.value === "") {
        utils.showOTPAlert();
        return false;
      }

      // 驗證OTP碼是否正確
      // 20241114-將清除倒數計時移到驗證成功後
      if (otpInput.value !== "123456") {
        utils.showOTPAlert();
        return false;
      } else {
        if (countdownTimer) {
          clearInterval(countdownTimer);
        }
        otpInput.disabled = true;
        reservationButtonSend.disabled = true;
        reservationButtonSend.textContent = "驗證成功";
      }

      // 驗證是否勾選隱私權政策
      if (!privacy.checked) {
        utils.showCustomAlert("請勾選相關隱私權政策使用及接收獎勵消息");
        return false;
      }

      // 顯示完成預約提示
      utils.showCompleteAlert();
    });
  },
};

// 初始化函數
const init = {
  // 初始化Lenis滾動套件
  lenis: () => {
    const lenis = new Lenis({ smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsapWithCSS.ticker.add((time) => lenis.raf(time * 1000));
    return lenis;
  },
  // 職業介紹區塊的Swiper
  roleSwiper: () => {
    // 20241114-整個roleSwiper()有修改，直接整個複製過來
    const roleButtonRole = document.querySelectorAll(".role__btn-role");

    const roleSwiper = new Swiper(".role-swiper", {
      modules: [Navigation],
      navigation: {
        nextEl: ".role__swiper-button-next",
        prevEl: ".role__swiper-button-prev",
      },
      loop: true,
      on: {
        slideChange: function (swiper) {
          roleButtonRole.forEach((roleButton) => {
            roleButton.classList.remove("active");
          });
          roleButtonRole[swiper.realIndex].classList.add("active");
        },
      },
    });

    roleButtonRole.forEach((roleButton) => {
      roleButton.addEventListener("click", function (e) {
        const targetIndex = e.target.dataset.index;
        roleSwiper.slideToLoop(targetIndex, 0);
        roleButtonRole.forEach((roleButton) => {
          roleButton.classList.remove("active");
        });
        roleButton.classList.add("active");
      });
    });

    roleButtonRole[0].classList.add("active");
  },

  // 遊戲特色區塊的Swiper
  featureSwiper: () => {
    new Swiper(".feature-swiper", {
      modules: [Navigation, EffectCoverflow],
      effect: "coverflow",
      coverflowEffect: {
        rotate: 0,
        stretch: 80,
        depth: 0,
        modifier: 1,
        scale: 0.8,
      },
      slidesPerView: 1.2,
      initialSlide: 0,
      centeredSlides: true,
      navigation: {
        nextEl: ".feature__swiper-button-next",
        prevEl: ".feature__swiper-button-prev",
      },
      breakpoints: {
        768: {
          coverflowEffect: {
            stretch: 100,
          },
        },
        1200: {
          coverflowEffect: {
            stretch: 110,
          },
        },
      },
    });
  },

  // 設定VH變數
  setVH: () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty("--vh", `${vh}px`);
  },
};

// 主要函數
function main() {
  nav();
  section();
  init.roleSwiper();
  init.featureSwiper();
  init.setVH();
  window.lenis = init.lenis();
  window.mcc = "886";
  Object.values(eventListeners).forEach((listener) => listener(window.lenis));
}

// 網站載入完成後執行主要函數
window.addEventListener("DOMContentLoaded", main);

// 網站載入完成前執行loading動畫
document.onreadystatechange = function () {
  const loading = document.querySelector(".loading");
  const loadingLogo = document.querySelector(".loading__logo");
  const loadingText = document.querySelector(".loading__text");
  gsapWithCSS.fromTo(
    loadingLogo,
    { yPercent: -10, opacity: 0 },
    { yPercent: 0, duration: 1, opacity: 1 }
  );
  gsapWithCSS.fromTo(
    loadingText,
    { yPercent: 10, opacity: 0 },
    { yPercent: 0, duration: 1, opacity: 1, delay: 0.5 }
  );
  if (document.readyState === "complete") {
    setTimeout(() => {
      gsapWithCSS.to(loadingLogo, {
        scale: 1.1,
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          loading?.classList.add("loaded");
        },
      });
      gsapWithCSS.to(loadingText, {
        duration: 0.5,
        opacity: 0,
        delay: 0.1,
      });
    }, 2000);
  }
};
