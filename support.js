const aside = document.getElementById('aside');
const Switch = document.getElementById('switch');
const icon = document.getElementById('icon');

for (let i = 1 ; i <= 6 ; i++){
    let asidea = document.createElement('div');
    asidea.classList.add('asidea');
    asidea.setAttribute('group',`${i}`);
    aside.appendChild(asidea);
}
const asidea1 = document.querySelector('[group="1"]');
asidea1.classList.add('asideac');

const asidea = document.querySelectorAll('.asidea');
// 倒计时
function countdown() {
    let now = new Date();

    const tar = new Date('2025-10-30T21:00');
    const diff = tar - now;
    if(diff > 0){
        const days = Math.floor(diff / (1000*3600*24));
        const hours = Math.floor((diff % (1000*3600*24)) / (1000*3600));
        const minutes = Math.floor((diff % (1000*3600)) / (1000*60));
        const seconds = Math.floor((diff % (1000*60)) / 1000);

        document.getElementById('countDown').innerHTML=`距离ddl还有${days}天${hours}小时${minutes}分钟${seconds}秒`;
    }else{
        const negDiff = now - tar;
        const ndays = Math.floor(negDiff / (1000*3600*24));
        const nhours = Math.floor((negDiff % (1000*3600*24)) / (1000*3600));
        const nminutes = Math.floor((negDiff % (1000*3600)) / (1000*60));
        const nseconds = Math.floor((negDiff % (1000*60)) / 1000);

        document.getElementById('countDown').innerHTML=`ddl已经过去${ndays}天${nhours}小时${nminutes}分钟${nseconds}秒`;
    }

};
countdown();
setInterval(countdown,1000);

// 收起
Switch.addEventListener('click',function() { 
    if (aside.classList.contains('aside1')){
        aside.classList.add('aside0');
        aside.classList.remove('aside1');
    }else{
        aside.classList.add('aside1');
        aside.classList.remove('aside0');
    }
});

// 创建卡片
// 定义栏数
const amount1 = 6;
// 定义栏内卡片数
const amount2 = 5;
// 定义数字对应字典
const transDict = '一二三四五六';

// 点赞函数


for (let i = 1 ; i <= amount1 ; i++){
    // 创建卡组容器
    let cardGroup = document.createElement('div');
    cardGroup.classList.add('cardGroups');
    cardGroup.id = `${i}`;
    document.getElementById('main').appendChild(cardGroup);
    //  创建卡组标题
    let categoryTitle = document.createElement('h2');
    categoryTitle.classList.add('categoryTitle');
    categoryTitle.textContent = `第${transDict[i-1]}栏`;
    document.getElementById(i).appendChild(categoryTitle);
    // 添加导航名
    for(let k = 0 ; k < asidea.length ; k++) {
        if(asidea[k].getAttribute('group') === i.toString()) {
            asidea[k].textContent = `第${transDict[i-1]}栏`;
    };
    };
    // 添加卡片
    let cardFrag =document.createDocumentFragment();
    for (let j = 1 ; j <= amount2 ; j++){
        // 创建卡片标题
        let cardTitle = document.createTextNode(`${i}.${j} 学生在线，精彩无限！`);
        let cardHeader = document.createElement('div');
        cardHeader.classList.add('card-header');
        cardHeader.appendChild(cardTitle);
        // 创建卡片内容
        let cardContent = document.createElement('div');
        cardContent.classList.add('card-content');
        cardContent.id = `${i}.${j}`;
        cardContent.textContent = '学生在线，精彩无限。和有趣的人发现更精彩的自己！';
        // 创建日期和赞评框
        let frame = document.createElement('div');
        frame.classList.add('frame');
        // 创建日期显示
        let cardDate = document.createElement('div');
        cardDate.classList.add('card-date');
        cardDate.textContent = '2025-10-28';
        // 创建点赞、评论
        let likeFrame = document.createElement('div');
        likeFrame.classList.add('like-frame');

        let like = document.createElement('div');
        like.innerHTML = '<i class="fa-regular fa-thumbs-up"></i>';
        let likeCount = document.createElement('span');
        likeCount.textContent = '0';

        let com = document.createElement('span');
        com.innerHTML = '<i class="fa-regular fa-comment"></i>';
        let comCount = document.createElement('span');
        comCount.textContent = '0';
        // 点赞、评论容器
        let likeContainer = document.createElement('div');
        likeContainer.classList.add('like-container');
        let comContainer = document.createElement('div');
        comContainer.classList.add('like-container');
        // 点赞函数
        likeContainer.addEventListener('click',function(){
            const likeButton = this.querySelector('i');
            const likeCount = this.querySelector('span');
            if(likeButton.classList.contains('fa-solid')){
                likeCount.textContent = parseInt(likeCount.textContent) - 1;
                likeButton.classList.add('fa-regular');
                likeButton.classList.remove('fa-solid');
            }else{
                likeCount.textContent = parseInt(likeCount.textContent) + 1;
                likeButton.classList.add('fa-solid');
                likeButton.classList.remove('fa-regular');
            };
        });
        // 组装likeFrame
        likeContainer.appendChild(like);
        likeContainer.appendChild(likeCount);
        comContainer.appendChild(com);
        comContainer.appendChild(comCount);
        likeFrame.appendChild(likeContainer);
        likeFrame.appendChild(comContainer);
        // 组装frame
        frame.appendChild(cardDate);
        frame.appendChild(likeFrame);
        
        // 组装卡片
        let card = document.createElement('div');
        card.classList.add('card');
        card.appendChild(cardHeader);
        card.appendChild(cardContent);
        card.appendChild(frame);
    
        cardFrag.appendChild(card);
    };
    document.getElementById(i).appendChild(cardFrag);
};

document.getElementById('1').classList.add('cardGroupsc');
document.getElementById('1.2').style.textAlign = 'center';
document.getElementById('1.3').style.fontWeight = 'bold';
document.getElementById('1.4').style.textDecoration = 'underline';
document.getElementById('1.5').style.color = 'red';

// 导航栏切换卡组
const groupsAmount = document.querySelectorAll('.cardGroups');
for(let i = 0 ; i < asidea.length ; i++){
    // 监听器
    asidea[i].addEventListener('click',function(){
        // 移除原导航的active
        for(let j = 0 ; j < asidea.length ; j++){
            asidea[j].classList.remove('asideac');
        }
        // 新导航添加asideac
        this.classList.add('asideac');
        
        // 移除原card的active
        for(let n = 0 ; n < groupsAmount.length ; n++) {
            document.getElementById(`${n+1}`).classList.remove('cardGroupsc');
        };
        // 新card添加active x
        const group = this.getAttribute('group');
        document.getElementById(`${group}`).classList.add('cardGroupsc');
        } );
    };


