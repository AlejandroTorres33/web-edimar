let currentImage = 0;
const images = [
  'https://imgs.search.brave.com/bdnlD5eSdZbRpbQBsp_2E6o03uFlTF455OQ1b0Uw-vk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2JjLzEw/LzY4L2JjMTA2ODJk/NzM0MWQyMTFmNzY4/YjFlMzNjM2ZkZjI5/LmpwZw',
  'https://imgs.search.brave.com/2EZupnyrHdFaeiDfL4BTck8SvaJuPmFjek-WEUtfGHM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/Zm90by1ncmF0aXMv/ZG9zLWhlcm1vc29z/LXJhbW9zLWZsb3Jl/cy1zdXBlcmZpY2ll/LWdyaXNfMTE0NTc5/LTM5NDI5LmpwZz9z/ZW10PWFpc19oeWJy/aWQmdz03NDA'
];

window.addEventListener('DOMContentLoaded', () => {
  const imageElement = document.querySelector('.services-image');
  setInterval(() => {
    currentImage = (currentImage + 1) % images.length;
    imageElement.src = images[currentImage];
  }, 2500);
});