// <----------------------------------global variables---------------------------------->
const 
    // Head
    pageIcon = document.querySelector('head link[rel="icon"]'),
    // Nav
    navSection = document.querySelector('nav'),
    navImg = document.querySelector('nav #NavContainer #NavRow1 #NavCol1 .imgLogo img'),
    navMenu = document.querySelector('nav #NavContainer #NavRow1 #NavCol2'),
    navLinks = document.querySelectorAll('#NavCol21 ul li'),
    shopPopup = document.getElementById('ShopPopup'),
    shopPopupContent = document.querySelector('#ShopPopup ._container .container .row'),
    shopPopupMessege = document.querySelector('#ShopPopup ._container .messege'),
    loginPopup = document.getElementById('LoginPopup'),
    removeFromCartBtnInShop = document.querySelectorAll(`nav #ShopPopup ._container .row [class*="col-"] .buttons`),
    // Header
    headerSection = document.querySelector('header'),
    headerContents = document.querySelectorAll('header [class*="content"]'),
    // Offer
    offerSection = document.getElementById('Offer'),
    //Latest
    latestSection = document.getElementById('Latest'),
    latestTitleImg = document.querySelector('#Latest .title img'),
    latestContent = document.getElementById('LatestContent'),
    latestShoesImgs = document.querySelectorAll('#Latest #LatestContent>.row .imgsCol>.row .sideImgs>.row>[class*="col"] .img'),
    //Featured
    featuredSection = document.getElementById('Featured'),
    featuredTitleImg = document.querySelector('#Featured .title img'),
    featuredContent = document.querySelector('#Featured #FeaturedContent .row'),
    featuredPopup = document.querySelector('#Featured .popup');

let shoesFeatured = [shoe1,shoe2,shoe3,shoe4,shoe5,shoe6,shoe7,shoe8,shoe9,shoe10,shoe11,shoe12,shoe13,shoe14,shoe15,shoe16],
    shoesLatest = [shoe17,shoe18,shoe19],
    shoesShop = [...shoesFeatured,...shoesLatest],
    myShoes = [];

generateLatest();
generateFeatured();

const 
    featuredImgDotsCollection = document.querySelectorAll('#Featured #FeaturedContent>.row>[class^="col"] ._card .dots'),
    addToCartBtnInLatest = document.querySelectorAll(`#Latest #LatestContent>.row .infoCol .button.add-to-cart`),
    removeFromCartBtnInLatest = document.querySelectorAll(`#Latest #LatestContent>.row .infoCol .button.remove-from-cart`),
    addToCartBtnInFeatured = document.querySelectorAll('#Featured #FeaturedContent>.row>[class^="col"] ._card .popup>.row>[class^=" col"] .button.addToCart'),
    removeFromCartBtnInFeatured = document.querySelectorAll('#Featured #FeaturedContent>.row>[class^="col"] ._card .popup>.row>[class^=" col"] .button.RemoveFromCart');



addScrollEvent();
addKeyEvents();
defaultContent();
closeFeaturedPopupOnClickOutside();
closeLoadingScreenAfterLoad();
setDefaultDotImgInFeatured();
setDefaultColorAndSizeInFeaturedPopup();
setDefaultColorAndSizeInLatestPopup();
updateMyShoesFromLocalStorage();
generateShopPopupContent();
setDefaltButtons();
setDefaultData();


