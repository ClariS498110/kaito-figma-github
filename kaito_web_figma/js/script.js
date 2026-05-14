// 最初の画面に戻る動作
const pagetopbtn = document.querySelector(".reTOP");

pagetopbtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
    });
});

// // スクロールバーを追加(多分いらない)
// const getScrollPercent =() => {
//     // スクロール量
//     const scrolled = window.scrollY;

//     //console.log(`${scrolled} スクロールされました`);
//     //ページ全体の高さ
//     const pageHeight = document.documentElement.scrollHeight;

//     //表示領域の高さ
//     const viewHeight = document.documentElement.clientHeight;

//     // スクロールされた割合
//     const percentage = scrolled / (pageHeight - viewHeight) * 100;
//     //console.log(percentage);

//     //プログレスバーに幅を指定
//     document.querySelector('#bar').style.width = `${percentage}%`;

//     //console.log(`ページの高さ:${pageHeight},表示領域の高さ:${viewHeight}`)



// }

// // スクロールされたかの確認用
// window.addEventListener('scroll',getScrollPercent);




// IntersectionObserver
//アニメーション
// 監視対象が画面内に現れたら実行する動作



const showh2 = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const keyframes = {
                opacity: [0, 1],
                translate: ['0 50px', 0],
            };

            const options = {
                duration: 2000,
                easing: 'ease',
                fill: 'forwards',
            };

            entry.target.animate(keyframes, options);
        }


    });
}


// 監視ロボットの設定
const h2Observer = new IntersectionObserver(showh2);

const h2elements = document.querySelectorAll('.animation');

// h2を監視するように設定
h2elements.forEach(h2 => {
    h2Observer.observe(h2);
});










