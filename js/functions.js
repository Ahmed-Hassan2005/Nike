function nextContent(){
    const length = headerContents.length;
    let    showCounter = 0;
    for(let i = 0 ; i < length ; i++){
        if(headerContents[i].classList.contains("show"))
            showCounter++;
    }
    if(showCounter==1){
        let active = Array.from(headerContents).find(el => el.classList.contains("show")),
            current = Array.from(headerContents).indexOf(active),
            next = (current + 1) % length;
        upadteContent(next);
    }
    else{
        defaultContent();
    }
}

function prevContent(){
    const length = headerContents.length;
    let    showCounter = 0;
    for(let i = 0 ; i < length ; i++){
        if(headerContents[i].classList.contains("show"))
            showCounter++;
    }
    if(showCounter==1){
        let active = Array.from(headerContents).find(el => el.classList.contains("show")),
            current = Array.from(headerContents).indexOf(active),
            prev = (current - 1 + length) % length;
        upadteContent(prev);
    }
    else{
        defaultContent();
    }
}

// Helper function
function upadteContent(index){
    removeAllShow();
    headerContents[index].classList.add("show");
    document.documentElement.style.setProperty('--main-color', `var(--color-${index+1})`);
    navImg.classList.add(`color-${index+1}`);
    latestTitleImg.classList.add(`color-${index+1}`);
    featuredTitleImg.classList.add(`color-${index+1}`);
    pageIcon.href = `./imgs/Nav/nav-${index+1}.png`;
}

function removeAllShow(){
    const length = headerContents.length;
    for(let i = 0 ; i < length ; i++){
        headerContents[i].classList.remove("show");        
        navImg.classList.remove(`color-${i+1}`);
        latestTitleImg.classList.remove(`color-${i+1}`);
        featuredTitleImg.classList.remove(`color-${i+1}`);
    }
}

function defaultContent(){
    removeAllShow();
    headerContents[0].classList.add("show");
    document.documentElement.style.setProperty('--main-color', 'var(--color-1)');
    navImg.classList.add('color-1');
    latestTitleImg.classList.add('color-1');
    featuredTitleImg.classList.add('color-1');
    pageIcon.href = `./imgs/Nav/nav-1.png`;
}

function toggleShopPopup(){
    shopPopup.classList.toggle("active");
}

function toggleLoginPopup(){
    loginPopup.classList.toggle("active");
}

function toggleNavMenu(){
    navMenu.classList.toggle("show");
}

function defaultMessegeInShop(){
    let buyButton = document.querySelector('nav #ShopPopup ._container .buyNow');
    let counter = 0;
    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);

        if (key.includes("myShoes")) {
            counter++;
        }
    }
    if(counter){
        shopPopupMessege.classList.add('d-none');
        buyButton.classList.remove('hide');
    }else{
        shopPopupMessege.classList.remove('d-none');
        buyButton.classList.add('hide');
    }
}

function generateShopPopupContent(){
    shopPopupContent.innerHTML = '';
    for(let i = 0; i < myShoes.length; i++){
        let shoeObject = myShoes[i],
            shoeId = shoeObject.id,
            shoe = shoesShop.find(item => item.id === shoeId),
            color = shoeObject.color,
            size = shoeObject.size,
            price = shoe.price,
            discount = shoe.discount,
            priceAfterDiscount = MyMath.round((price - discount * price) * 100) / 100,
            name = shoe.name,
            image = shoe.images[0];
        if (!shoe) continue;

        shopPopupContent.innerHTML += `
            <div class="col-12 col-md-4">
                <div class="_card">
                    <div class="img">
                        <img src="./imgs/Latest/shoe-${shoeId}/${image}" alt="">
                    </div>
                    <h4>${name}</h4>
                    <div class="price">
                        Price : ${discount != 0 ? `<del>${price}<sup>$</sup></del>` : ''} <span>${priceAfterDiscount}<sup>$</sup></span>
                    </div>
                    <div class="size">
                        Size : <span>${size}</span>
                    </div>
                    <div class="color">
                        Color : <div class="dot" style="background-color: ${color};"></div>
                    </div>
                    <div class="buttons">
                        <button class="remove-from-cart" onclick="removeFromCart(${shoeId})">Remove from Cart</button>
                    </div>
                </div> 
            </div>
        `;
    }
}

// <------------------------------Latest functions------------------------------>

function generateLatest(){
    latestContent.innerHTML = '';
    for(let i = 0; i < shoesLatest.length; i++){
        let currentShoe = shoesLatest[i],
            id = currentShoe.id,
            name = currentShoe.name,
            images = currentShoe.images,
            price = currentShoe.price,
            discount = currentShoe.discount,
            priceAfterDiscount = MyMath.round((price - discount * price) * 100) / 100,
            description = currentShoe.description;
        latestContent.innerHTML += `
            <div class="row">
                <div class="col-12 col-lg-6 imgsCol">
                    <div class="row">
                        <div class="col-12 col-sm-2 flex-row flex-sm-column sideImgs">
                            <div class="row p-0">
                                ${getLatestImgs(currentShoe)}
                            </div>
                        </div>
                        <div class=" col-12 col-sm-10 mainImg">
                            <div class="img">
                                <img src="./imgs/Latest/shoe-${id}/${images[0]}" alt="" class="img-fluid">
                            </div>
                        </div>
                    </div>
                </div>
                <div class=" col-12 col-lg-6 infoCol">
                    <h3>${name}</h3>
                    <p>${description}</p>
                    <div class="price">
                        Price : ${discount != 0 ? `<del>${price}<sup>$</sup></del>`: ''} <span>${priceAfterDiscount}<sup>$</sup></span>
                    </div>
                    <div class="size">
                        Size :
                        ${getLatestSizes(currentShoe)}
                    </div>
                    <div class="color">
                        Color:
                        ${getLatestColors(currentShoe)}
                    </div>
                    <div class="button add-to-cart" onclick="addToCartInLatest(${id})">Add To Cart</div>
                    <div class="button remove-from-cart hide" onclick="removeFromCart(${id})">Remove From Cart</div>
                </div>
            </div>
        `;
    }
}

//helper function
function getLatestImgs(shoe){
    let result = '',
        id =shoe.id,
        images = shoe.images;
    for(let i = 0; i < images.length; i++){
        result += `             
        <div class="col-3 col-sm-12 p-0">
            <div class="img" onclick='switchToImgInLatest(${id}, ${i})'>
                <img src="./imgs/Latest/shoe-${id}/${images[i]}" alt="" class="img-fluid">
            </div>
        </div>`;
    }
    return result;
}

//helper function
function getLatestSizes(shoe){
    let result = '',
        sizes = shoe.sizes;
    for(let i = 0; i < sizes.length; i++){
        result += `<div onclick='updateSizeInLatest(${shoe.id}, ${i})'>${sizes[i]}</div>\n`;
    }
    return result;
}

//helper function
function getLatestColors(shoe){
    let result = '',
        colors = shoe.colors;
    for(let i = 0; i < colors.length; i++){
        result += `
            <div class='dot' style='background-color:${colors[i]};' onclick="updateColorInLatest(${shoe.id}, ${i})"> </div>
        `;
    }
    return result;
}

function switchToImgInLatest(shoeId, index){
    const shoe = shoesLatest.find(item => item.id === shoeId);
    if (!shoe) return;
    const nextImage = shoe.images[index];
    if (!nextImage) return;
    const cardImg = document.querySelector(`#Latest #LatestContent>.row>[class^="col"]>.row>[class^=" col"] .img img[src*="${shoeId}"]`);
    if (!cardImg) return;
    cardImg.src = `./imgs/Latest/shoe-${shoeId}/${nextImage}`;
}

function setDefaultColorAndSizeInLatestPopup(){
    const 
        latestProperties = document.querySelectorAll(`#Latest #LatestContent>.row .infoCol`);
    for(let i = 0; i < latestProperties.length; i++){
        const 
            sizes = latestProperties[i].querySelectorAll('.size div'),
            colors = latestProperties[i].querySelectorAll('.color .dot');
        sizes.forEach(dot => dot.classList.remove('active'));
        colors.forEach(dot => dot.classList.remove('active'));
        if (sizes[0])            
            sizes[0].classList.add('active');
        if (colors[0])            
            colors[0].classList.add('active');
    }
}

function updateColorInLatest(shoeId, index){
    const
        shoeImg = document.querySelector(`#Latest #LatestContent>.row .imgsCol>.row .mainImg .img img[src*="${shoeId}"]`),
        card = shoeImg.closest('#Latest #LatestContent>.row');
    if (!card) return;
    const colors = card.querySelectorAll('.infoCol .color .dot');
    console.log(colors);
    if (!colors) return;
    colors.forEach(dot => dot.classList.remove('active'));
    if (colors[index])        
        colors[index].classList.add('active');
}

function updateSizeInLatest(shoeId, index){
    const
        shoeImg = document.querySelector(`#Latest #LatestContent>.row .imgsCol>.row .mainImg .img img[src*="${shoeId}"]`),
        card = shoeImg.closest('#Latest #LatestContent>.row');
    if (!card) return;
    const sizes = card.querySelectorAll('.infoCol .size div');
    console.log(sizes);
    if (!sizes) return;
    sizes.forEach(dot => dot.classList.remove('active'));
    if (sizes[index])        
        sizes[index].classList.add('active');
}

function addToCartInLatest(shoeId){
    const shoe = shoesLatest.find(item => item.id === shoeId);
    if (!shoe) return;
    const
        shoeImg = document.querySelector(`#Latest #LatestContent>.row .imgsCol>.row .mainImg .img img[src*="${shoeId}"]`),
        card = shoeImg.closest('#Latest #LatestContent>.row');
    if (!card) return;
    const 
        addToCartBtn = card.querySelector('.infoCol .add-to-cart'),
        removeFromCartBtn = card.querySelector('.infoCol .remove-from-cart'),
        color = card.querySelector('.infoCol .color .dot.active'),
        size = card.querySelector('.infoCol .size div.active');
    if (!addToCartBtn || !removeFromCartBtn) return;
    addToCartBtn.classList.add('hide');
    removeFromCartBtn.classList.remove('hide');
    let myShoe = {
        id: shoe.id,
        color: color ? color.style.backgroundColor : null,
        size: size ? size.textContent : null
    }
    addToLocalStorage(myShoe);
    generateShopPopupContent();
    defaultMessegeInShop();
}

// <------------------------------Featured functions------------------------------>

function generateFeatured(){
    featuredContent.innerHTML = '';
    for(let i = 0; i < shoesFeatured.length; i++){
        let currentShoe = shoesFeatured[i],
            id = currentShoe.id,
            name = currentShoe.name,
            images = currentShoe.images,
            price = currentShoe.price,
            discount = currentShoe.discount,
            description = currentShoe.description,
            priceAfterDiscount = MyMath.round((price - discount * price) * 100) / 100;
        featuredContent.innerHTML += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <div class="_card">
                    ${discount != 0 ? `<div class="discount">-${MyMath.round(discount * 10000) / 100}%</div>` : ''}
                    <div class="img">
                        <img src="./imgs/Latest/shoe-${id}/${images[0]}" alt="" class="img-fluid">
                    </div>
                    <div class="magnifyingGlass position-absolute" onclick="openFeaturedPopup(${id})">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </div>
                    <div class="dots">
                        ${getFeaturedDots(currentShoe)}
                    </div>
                    <h5>${name}</h5>
                    <div class="price">
                        ${discount != 0 ? `<del>${price}<sup>$</sup></del>`: ''} <span>${priceAfterDiscount}<sup>$</sup></span>
                    </div>
                    <div class="popup">
                        <div class="row">
                            <div class="col-12 col-md-6">
                                <div class="row">
                                    <div class="col-12">
                                        <img src="./imgs/Latest/shoe-${id}/${images[0]}" alt="" class="img-fluid">
                                    </div>
                                    ${getFeaturedImgs(currentShoe)}
                                </div>
                            </div>                            
                            <div class=" col-12 col-md-6">
                                <h3>Featured Product</h3>
                                <div class="_price">
                                    Price : ${discount != 0 ? `<del>${price}<sup>$</sup></del>`: ''} <span>${priceAfterDiscount}<sup>$</sup></span>
                                </div>
                                <hr>
                                <p>${description}</p>
                                <div class="size">
                                    Size:
                                    ${getFeaturedSizes(currentShoe)}
                                </div>
                                <div class="color">
                                    Color:
                                    ${getFeaturedColors(currentShoe)}
                                </div>
                                <div class="button addToCart" onclick='addToCartInFeatured(${id})'>Add to Cart</div>
                                <div class="button RemoveFromCart hide" onclick='removeFromCart(${id})'>Remove Cart</div>
                            </div>
                        </div>
                    </div>
                </div>    
            </div>
        `;
    }
}

//helper function
function getFeaturedDots(shoe){
    let result = '',
        images = shoe.images;
    for(let i = 0; i < images.length; i++){
        result += `<span onclick="switchToImg(${shoe.id}, ${i}, this); updateDotImgInFeatured(${shoe.id}, ${i})"></span>`;
    }
    return result;
}

//helper function
function getFeaturedImgs(shoe){
    let result = '',
        id =shoe.id,
        images = shoe.images;
    for(let i = 0; i < images.length; i++){
        result += `
            <div class="col-3">
                <img src="./imgs/Latest/shoe-${id}/${images[i]}" alt="" class="img-fluid" onclick="switchToImgInPopup(${shoe.id}, ${i})">
            </div>`;
    }
    return result;
}

//helper function
function getFeaturedSizes(shoe){
    let result = '',
        sizes = shoe.sizes;
    for(let i = 0; i < sizes.length; i++){
        result += `
            <span onclick="updateSizeInFeaturedPopup(${i})">${sizes[i]}</span>
        `;
    }
    return result;
}

//helper function
function getFeaturedColors(shoe){
    let result = '',
        colors = shoe.colors;
    for(let i = 0; i < colors.length; i++){
        result += `
            <span class="dot" onclick="updateColorInFeaturedPopup(${i})" style="background-color: ${colors[i]};"></span>
        `;
    }
    return result;
}

function switchToImg(shoeId, index, clickedDot){
    const shoe = shoesFeatured.find(item => item.id === shoeId);
    if (!shoe) return;

    const nextImage = shoe.images[index];
    if (!nextImage) return;

    const card = clickedDot.closest('.col-12.col-sm-6.col-md-4.col-lg-3');
    if (!card) return;

    const mainImage = card.querySelector('.img img');
    if (!mainImage) return;

    mainImage.src = `./imgs/Latest/shoe-${shoeId}/${nextImage}`;
}

function switchToImgInPopup(shoeId, index){
    const shoe = shoesFeatured.find(item => item.id === shoeId);
    if (!shoe) return;

    const nextImage = shoe.images[index];
    if (!nextImage) return;

    const popup = document.querySelector(`#Featured .popup.active`);
    if (!popup) return;

    const mainImage = popup.querySelector('.col-12 img');
    if (!mainImage) return;

    mainImage.src = `./imgs/Latest/shoe-${shoeId}/${nextImage}`;
}

function openFeaturedPopup(shoeId){
    const shoe = shoesFeatured.find(item => item.id === shoeId);
    if (!shoe) return;
    const card = document.querySelector(`.col-12.col-sm-6.col-md-4.col-lg-3 .img img[src*="${shoeId}"]`);
    if (!card) return;
    const popup = card.closest('.col-12.col-sm-6.col-md-4.col-lg-3').querySelector('.popup');
    if (!popup) return;
    popup.classList.add('active');
}

function closeFeaturedPopupOnClickOutside(){
    document.addEventListener('click', (e) => {
        const popup = e.target.closest('#Featured .popup');
        if (!popup) return;
        if (e.target === popup)
            popup.classList.remove('active');
    });
}

function closeLoadingScreenAfterLoad(){
    window.addEventListener("load", () => {
        const loadingScreen = document.getElementById("LoadingScreen");
        loadingScreen.classList.add("d-none");
    });
}

function setDefaultDotImgInFeatured(){
    for(let i = 0; i < featuredImgDotsCollection.length; i++){
        let featuredImgDots = featuredImgDotsCollection[i].querySelectorAll('span');
        for(let j = 0; j < featuredImgDots.length; j++)
            featuredImgDots[j].classList.remove('active');
        featuredImgDots[0].classList.add('active');
    }
}

function updateDotImgInFeatured(shoeId, index){
    const 
        img = document.querySelector(`.col-12.col-sm-6.col-md-4.col-lg-3 .img img[src*="${shoeId}"]`);
        card = img.closest('.col-12.col-sm-6.col-md-4.col-lg-3');
    if (!card) return;
    const dots = card.querySelectorAll('.dots span');
    if (!dots) return;
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) 
        dots[index].classList.add('active');
}

function setDefaultColorAndSizeInFeaturedPopup(){
    const popup = document.querySelectorAll(`#Featured .popup`);
    for(let i = 0; i < popup.length; i++){
        const 
            sizes = popup[i].querySelectorAll('.row>[class^=" col"] .size span'),
            colors = popup[i].querySelectorAll('.row>[class^=" col"] .color .dot');
        sizes.forEach(dot => dot.classList.remove('active'));
        colors.forEach(dot => dot.classList.remove('active'));
        if (sizes[0]) 
            sizes[0].classList.add('active');
        if (colors[0])            
            colors[0].classList.add('active');
    }
}

function updateColorInFeaturedPopup(index){
    const popup = document.querySelector(`#Featured .popup.active`);
    const colors = popup.querySelectorAll('.row>[class^=" col"] .color .dot');
    colors.forEach(dot => dot.classList.remove('active'));
    if (colors[index])            
        colors[index].classList.add('active');
    
    
}

function updateSizeInFeaturedPopup(index){
    const popup = document.querySelector(`#Featured .popup.active`);
    const sizes = popup.querySelectorAll('.row>[class^=" col"] .size span');
    sizes.forEach(dot => dot.classList.remove('active'));
    if (sizes[index])            
        sizes[index].classList.add('active');
    
}

function addToCartInFeatured(shoeId){
    const shoe = shoesFeatured.find(item => item.id === shoeId);
    if (!shoe) return;
    const
        popup = document.querySelector(`#Featured #FeaturedContent>.row>[class^="col"] ._card .popup.active`);
    if (!popup) return;
    const 
        addToCartBtn = popup.querySelector('.row>[class^=" col"] .button.addToCart'),
        removeFromCartBtn = popup.querySelector('.row>[class^=" col"] .button.RemoveFromCart'),
        color = popup.querySelector('.row>[class^=" col"] .color .dot.active'),
        size = popup.querySelector('.row>[class^=" col"] .size span.active');
    if (!addToCartBtn || !removeFromCartBtn) return;
    addToCartBtn.classList.add('hide');
    removeFromCartBtn.classList.remove('hide');
    let myShoe = {
        id: shoe.id,
        color: color ? color.style.backgroundColor : null,
        size: size ? size.textContent : null
    }
    addToLocalStorage(myShoe);
    generateShopPopupContent();
    defaultMessegeInShop();
}



// <------------------------------Other functions------------------------------>

function addScrollEvent(){
    scrollFunction();
    window.addEventListener('scroll', scrollFunction);
}

//helper function
function scrollFunction(){
    const precision = 5;
    let //sections heights
        navHeight = navSection.offsetHeight,
        headerHeight = headerSection.offsetHeight,
        offerHeight = offerSection.offsetHeight,
        latestHeight = latestSection.offsetHeight,
        featuredHeight = featuredSection.offsetHeight,
        //heights
        height1 = headerHeight + offerHeight - navHeight,
        height2 = height1 + latestHeight,
        height3 = height2 + featuredHeight,
        //positions
        onLatest = this.window.scrollY - height1,
        onFeatured = this.window.scrollY - height2,
        //bool position
        atTheTopOfHeader = precision > this.window.scrollY,
        atTheTopOfLatest =  precision > MyMath.abs(onLatest),
        atTheTopOfFeatured = precision > MyMath.abs(onFeatured),
        atTheTop = atTheTopOfHeader || atTheTopOfLatest || atTheTopOfFeatured ,
        //bool range
        inRangeOfHeader = 0 < this.window.scrollY && this.window.scrollY < height1,
        inRangeOfLatest = height1 < this.window.scrollY && this.window.scrollY < height2,
        inRangeOfFeatured = height2 < this.window.scrollY && this.window.scrollY < height3;

    if(atTheTop){
        document.documentElement.style.setProperty('--nav-background', 'var(--nav-background-1)');
    }else{
        document.documentElement.style.setProperty('--nav-background', 'var(--nav-background-2)');
    }

    if(inRangeOfHeader){
        for(let i = 0; i < navLinks.length; i++)
            navLinks[i].classList.remove('activated');
        navLinks[0].classList.add('activated');
    }else if(inRangeOfLatest){
        for(let i = 0; i < navLinks.length; i++)
            navLinks[i].classList.remove('activated');
        navLinks[1].classList.add('activated');
    }else if(inRangeOfFeatured){
        for(let i = 0; i < navLinks.length; i++)
            navLinks[i].classList.remove('activated');
        navLinks[2].classList.add('activated');
    }
}

function addKeyEvents(){
    document.addEventListener('keydown',function(e){
        if(e.key=='ArrowRight'){
            nextContent();
        }
        else if(e.key=='ArrowLeft'){
            prevContent();
        }
    });
}

function goTo(code){
    const tiniTiny = 1;
    let navHeight = navSection.offsetHeight,
        headerHeight = headerSection.offsetHeight,
        offerHeight = offerSection.offsetHeight,
        latestHeight = latestSection.offsetHeight,
        height1 = headerHeight + offerHeight - navHeight,
        height2 = height1 + latestHeight;
    if(code == 0){
        window.scrollTo(0,0);
    }else if(code == 1){
        window.scrollTo(0,height1 + tiniTiny);
    }else if(code == 2){
        window.scrollTo(0,height2 + tiniTiny);
    }
}

function addToLocalStorage(shoeObj){
    const key = JSON.stringify(`myShoes${shoeObj.id}`);
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, JSON.stringify(shoeObj));
    updateMyShoesFromLocalStorage();
}

function removeFromLocalStorage(shoeId){
    const key = JSON.stringify(`myShoes${shoeId}`);
    if (localStorage.getItem(key)) {
        localStorage.removeItem(key);
    }
    updateMyShoesFromLocalStorage();
}

function updateMyShoesFromLocalStorage(){
    myShoes = [];
    for(let i = 0; i < localStorage.length; i++){
        if(localStorage.key(i).includes(`myShoes`)){
            let shoeObj = JSON.parse(localStorage.getItem(localStorage.key(i)));
            myShoes.push(shoeObj);
        }
    }
}

function removeFromCart(shoeId){
    const shoe = shoesShop.find(item => item.id === shoeId);
    if (!shoe) return;
    let indexInLatest = shoesLatest.findIndex(item => item.id === shoeId),
        indexInFeatured = shoesFeatured.findIndex(item => item.id === shoeId);

    if (indexInFeatured !== -1) {
        addToCartBtnInFeatured?.[indexInFeatured]?.classList.remove('hide');
        removeFromCartBtnInFeatured?.[indexInFeatured]?.classList.add('hide');
    }
    if (indexInLatest !== -1) {
        addToCartBtnInLatest?.[indexInLatest]?.classList.remove('hide');
        removeFromCartBtnInLatest?.[indexInLatest]?.classList.add('hide');
    }
    removeFromLocalStorage(shoeId);
    generateShopPopupContent();
    defaultMessegeInShop();
}

function setDefaltButtons(){
    for(let i = 0; i < shoesLatest.length; i++){
        if(myShoes.find(item => item.id === shoesLatest[i].id)){
            addToCartBtnInLatest?.[i]?.classList.add('hide');
            removeFromCartBtnInLatest?.[i]?.classList.remove('hide');
        }else{
            addToCartBtnInLatest?.[i]?.classList.remove('hide');
            removeFromCartBtnInLatest?.[i]?.classList.add('hide');
        }
    }
    for(let i = 0; i < shoesFeatured.length; i++){
        if(localStorage.getItem(JSON.stringify(`myShoes${shoesFeatured[i].id}`)) !== null ){
            addToCartBtnInFeatured?.[i]?.classList.add('hide');
            removeFromCartBtnInFeatured?.[i]?.classList.remove('hide');
        }else{
            addToCartBtnInFeatured?.[i]?.classList.remove('hide');
            removeFromCartBtnInFeatured?.[i]?.classList.add('hide');
        }
    }
}

function setDefaultData(){
    // Latest Section
    for (let i = 0; i < shoesLatest.length; i++) {
        let shoeId = shoesLatest[i].id;
        let cartItem = myShoes.find(item => item.id === shoeId);
        if (!cartItem) continue;

        let shoeImg = document.querySelector(`#Latest #LatestContent>.row .imgsCol>.row .mainImg .img img[src*="shoe-${shoeId}/"]`);
        if (!shoeImg) continue;

        let card = shoeImg.closest('#Latest #LatestContent>.row');
        if (!card) continue;

        let colors = card.querySelectorAll('.infoCol .color .dot');
        let colorIndex = Array.from(colors).findIndex(dot => dot.style.backgroundColor === cartItem.color);
        if (colorIndex !== -1) {
            colors.forEach(dot => dot.classList.remove('active'));
            colors[colorIndex].classList.add('active');
        }
        
        let sizes = card.querySelectorAll('.infoCol .size div');
        let sizeIndex = Array.from(sizes).findIndex(div => div.textContent === cartItem.size);
        if (sizeIndex !== -1) {
            sizes.forEach(div => div.classList.remove('active'));
            sizes[sizeIndex].classList.add('active');
        }
    } 

    // Featured Section
    for (let i = 0; i < shoesFeatured.length; i++) {
        let shoeId = shoesFeatured[i].id;
        let cartItem = myShoes.find(item => item.id === shoeId);
        if (!cartItem) continue;

        let cardImg = document.querySelector(`.col-12.col-sm-6.col-md-4.col-lg-3 .img img[src*="shoe-${shoeId}/"]`);
        if (!cardImg) continue;

        let card = cardImg.closest('.col-12.col-sm-6.col-md-4.col-lg-3');
        if (!card) continue;

        let popup = card.querySelector('.popup');
        if (!popup) continue;

        let colors = popup.querySelectorAll('.row>[class^=" col"] .color .dot');
        let colorIndex = Array.from(colors).findIndex(dot => dot.style.backgroundColor === cartItem.color);
        if (colorIndex !== -1) {
            colors.forEach(dot => dot.classList.remove('active'));
            colors[colorIndex].classList.add('active');
        }
        
        let sizes = popup.querySelectorAll('.row>[class^=" col"] .size span');
        let sizeIndex = Array.from(sizes).findIndex(span => span.textContent === cartItem.size);
        if (sizeIndex !== -1) {
            sizes.forEach(span => span.classList.remove('active'));
            sizes[sizeIndex].classList.add('active');
        }
    } 
}


