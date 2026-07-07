// Minseon Roast Portfolio Shared JS

// Global admin password checker accessible from navigation
window.checkAdminPassword = () => {
    const pw = prompt("관리자 비밀번호를 입력하세요:");
    if (pw === "0927") {
        sessionStorage.setItem('admin_auth', 'true');
        window.location.href = "admin.html";
    } else if (pw !== null) {
        alert("비밀번호가 올바르지 않습니다!");
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Load Admin Custom Configurations
    const globalConfigs = JSON.parse(localStorage.getItem('global_configs')) || {
        heightLimit: 150,
        duckPitch: 320,
        pororoImg: "image/넙떠기 뽀로로.jpeg",
        certText: "위 사람은 평소 뽀로로와 오리를 빼닮아 지능 지수(IQ) 2.5를 기록하였으며, 자발적인 테스트를 통해 본인이 공식 바보임을 만천하에 증명하였으므로 이 인증서를 수여합니다."
    };

    // -----------------------------------------
    // 1. Navigation Active State Highlight
    // -----------------------------------------
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li');
    
    navLinks.forEach(li => {
        const link = li.querySelector('a');
        if (link && link.getAttribute('href') === currentPath) {
            li.classList.add('active');
        } else {
            li.classList.remove('active');
        }
    });

    // -----------------------------------------
    // 2. Height Simulator (short.html)
    // -----------------------------------------
    const heightSlider = document.getElementById('heightSlider');
    if (heightSlider) {
        const heightVal = document.getElementById('heightVal');
        const minseonAvatar = document.getElementById('minseonAvatar');
        const compareObj = document.getElementById('compareObj');
        const heightWarning = document.getElementById('heightWarning');

        const updateHeight = (val) => {
            let actualVal = val;
            
            // Limit height mockingly
            if (val > globalConfigs.heightLimit) {
                heightWarning.innerText = `경고: 민선이의 키는 ${globalConfigs.heightLimit}cm를 초과할 수 없도록 우주 법칙에 의해 설정되어 있습니다.`;
                actualVal = globalConfigs.heightLimit;
                heightSlider.value = globalConfigs.heightLimit;
            } else {
                heightWarning.innerText = "";
            }

            heightVal.innerText = actualVal;
            
            // Map height
            const displayPercent = (actualVal / 180) * 100;
            minseonAvatar.style.height = `${displayPercent}%`;

            // Dynamic objects comparison
            if (actualVal < 110) {
                compareObj.innerHTML = "<div>🐜</div><div>개미</div>";
                compareObj.style.height = "20px";
            } else if (actualVal < 130) {
                compareObj.innerHTML = "<div>🥫</div><div>콜라캔</div>";
                compareObj.style.height = "50px";
            } else if (actualVal < 145) {
                compareObj.innerHTML = "<div>🎒</div><div>초딩가방</div>";
                compareObj.style.height = "90px";
            } else {
                compareObj.innerHTML = "<div>🚪</div><div>문손잡이</div>";
                compareObj.style.height = "130px";
            }
        };

        heightSlider.addEventListener('input', (e) => {
            updateHeight(e.target.value);
        });

        // Initialize
        updateHeight(heightSlider.value);
    }

    // -----------------------------------------
    // 3. Lips Enlarger (lips.html)
    // -----------------------------------------
    const lipGraphic = document.getElementById('lipGraphic');
    if (lipGraphic) {
        const lipSizeVal = document.getElementById('lipSizeVal');
        const lipLevel = document.getElementById('lipLevel');
        const btnGrowLip = document.getElementById('btnGrowLip');
        const btnShrinkLip = document.getElementById('btnShrinkLip');
        let currentScale = 1.0;

        const lipLevels = [
            { max: 1.2, text: "평온한 상태 (자연산)" },
            { max: 1.6, text: "조금 부풀어 오름 (피로 누적)" },
            { max: 2.2, text: "오리와 구분이 불가능함 🦆" },
            { max: 3.0, text: "빨대 5개 동시 흡입 가능" },
            { max: Infinity, text: "입술이 얼굴을 지배함 (특이점)" }
        ];

        const updateLips = () => {
            lipGraphic.style.transform = `scale(${currentScale})`;
            lipSizeVal.innerText = (currentScale * 10).toFixed(1);
            
            const levelObj = lipLevels.find(level => currentScale <= level.max);
            lipLevel.innerText = levelObj ? levelObj.text : "우주적 두께";

            // Audio effect
            playSynthTone(150 + currentScale * 80, 0.1);
        };

        btnGrowLip.addEventListener('click', () => {
            currentScale += 0.2;
            if (currentScale > 4.0) currentScale = 4.0;
            updateLips();
        });

        btnShrinkLip.addEventListener('click', () => {
            currentScale -= 0.2;
            if (currentScale < 0.8) currentScale = 0.8;
            updateLips();
        });

        lipGraphic.addEventListener('click', () => {
            currentScale += 0.1;
            if (currentScale > 4.0) currentScale = 4.0;
            updateLips();
        });
    }

    // -----------------------------------------
    // 4. Duck Sound & Game (duck.html)
    // -----------------------------------------
    const duckToy = document.getElementById('duckToy');
    if (duckToy) {
        const playQuackSound = () => {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.type = 'sawtooth';
            const now = ctx.currentTime;
            osc.frequency.setValueAtTime(globalConfigs.duckPitch, now);
            osc.frequency.exponentialRampToValueAtTime(globalConfigs.duckPitch / 2, now + 0.15);
            
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(800, now);
            filter.Q.setValueAtTime(4, now);
            
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            
            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.3, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            
            osc.start(now);
            osc.stop(now + 0.22);
        };

        const createBubble = () => {
            const container = document.querySelector('.feature-visual');
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');
            
            const size = Math.random() * 25 + 10;
            const left = Math.random() * 80 + 10;
            const drift = (Math.random() * 60 - 30) + 'px';
            
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${left}%`;
            bubble.style.setProperty('--drift', drift);
            
            container.appendChild(bubble);
            
            setTimeout(() => {
                bubble.remove();
            }, 3000);
        };

        duckToy.addEventListener('click', () => {
            duckToy.classList.add('quacking');
            playQuackSound();
            for(let i=0; i<3; i++) {
                setTimeout(createBubble, i * 150);
            }
            setTimeout(() => {
                duckToy.classList.remove('quacking');
            }, 150);
        });
    }

    // -----------------------------------------
    // 5. Pororo Glasses Overlay (pororo.html)
    // -----------------------------------------
    const btnGlasses = document.getElementById('btnGlasses');
    if (btnGlasses) {
        const glassesOverlay = document.getElementById('glassesOverlay');
        const pororoImg = document.getElementById('pororoImg');
        if (pororoImg) {
            pororoImg.src = globalConfigs.pororoImg;
        }
        let glassesActive = false;

        btnGlasses.addEventListener('click', () => {
            glassesActive = !glassesActive;
            
            if (glassesActive) {
                glassesOverlay.classList.add('active');
                pororoImg.style.filter = 'blur(1px) saturate(1.4)';
                btnGlasses.innerText = "안경+헬멧 벗겨내기";
                playFanfareTone(523.25, 0.15);
                setTimeout(() => playFanfareTone(659.25, 0.15), 100);
            } else {
                glassesOverlay.classList.remove('active');
                pororoImg.style.filter = 'none';
                btnGlasses.innerText = "민선이에게 안경 씌우기";
                playFanfareTone(392.00, 0.15);
                setTimeout(() => playFanfareTone(261.63, 0.2), 100);
            }
        });
    }

    // -----------------------------------------
    // 6. Fool Game (fool.html)
    // -----------------------------------------
    const btnNotFool = document.getElementById('btn-not-fool');
    if (btnNotFool) {
        const btnFool = document.getElementById('btn-fool');
        const certificateBox = document.getElementById('certificate-box');
        const canvas = document.getElementById('canvas-confetti');
        const foolGameContainer = document.querySelector('.fool-game');

        if (certificateBox) {
            const paragraphs = certificateBox.querySelectorAll('p');
            if (paragraphs.length >= 2) {
                paragraphs[1].innerText = globalConfigs.certText;
            }
        }

        const moveButton = () => {
            const containerRect = foolGameContainer.getBoundingClientRect();
            const btnRect = btnNotFool.getBoundingClientRect();
            
            const maxLeft = containerRect.width - btnRect.width;
            const maxTop = containerRect.height - btnRect.height;
            
            const randomLeft = Math.max(10, Math.min(maxLeft - 10, Math.random() * maxLeft));
            const randomTop = Math.max(10, Math.min(maxTop - 10, Math.random() * maxTop));
            
            btnNotFool.style.left = `${randomLeft}px`;
            btnNotFool.style.top = `${randomTop}px`;
            
            playSynthTone(880, 0.05);
        };

        btnNotFool.addEventListener('mouseover', moveButton);
        btnNotFool.addEventListener('click', moveButton);

        btnFool.addEventListener('click', () => {
            btnFool.style.display = 'none';
            btnNotFool.style.display = 'none';
            certificateBox.style.display = 'block';
            canvas.style.display = 'block';
            playFoolFanfare();
            startConfetti();
        });
    }

    // -----------------------------------------
    // 7. Gacha Card Game (minigame.html)
    // -----------------------------------------
    const btnDraw1 = document.getElementById('btn-draw-1');
    if (btnDraw1) {
        const btnDraw10 = document.getElementById('btn-draw-10');
        const machineIdle = document.getElementById('machine-idle');
        const cardContainer = document.getElementById('card-container');
        const cardInner = document.getElementById('card-inner');
        const cardBack = document.getElementById('card-back');
        
        // Stats displays
        const drawCountVal = document.getElementById('draw-count-val');
        const countC = document.getElementById('count-C');
        const countR = document.getElementById('count-R');
        const countRR = document.getElementById('count-RR');
        const countSR = document.getElementById('count-SR');
        const countSSR = document.getElementById('count-SSR');
        const countUR = document.getElementById('count-UR');
        const countSUR = document.getElementById('count-SUR');
        const countGOAT = document.getElementById('count-GOAT');

        // Initialise Local Storage Stats
        let stats = JSON.parse(localStorage.getItem('gacha_stats')) || {
            total: 0,
            C: 0,
            R: 0,
            RR: 0,
            SR: 0,
            SSR: 0,
            UR: 0,
            SUR: 0,
            GOAT: 0,
            inventory: {}
        };
        stats.inventory = stats.inventory || {};

        const saveStats = () => {
            localStorage.setItem('gacha_stats', JSON.stringify(stats));
        };

        const updateStatsUI = () => {
            drawCountVal.innerText = stats.total;
            countC.innerText = stats.C;
            countR.innerText = stats.R;
            countRR.innerText = stats.RR;
            countSR.innerText = stats.SR;
            countSSR.innerText = stats.SSR;
            countUR.innerText = stats.UR;
            countSUR.innerText = stats.SUR;
            countGOAT.innerText = stats.GOAT;
        };

        updateStatsUI();

        // Grade Distribution Database
        // C: 30 cards, R: 20 cards, RR: 10 cards, SR: 7 cards, SSR: 5 cards, UR: 4 cards, SUR: 3 cards, GOAT: 1 card
        const cardDatabase = {
            C: Array.from({length: 30}, (_, i) => ({
                id: `C-${i+1}`,
                name: `C등급 #${i+1} : 꼬마 발가락 문지방 충돌`,
                art: "🦶💥",
                desc: `민선이가 발가락을 문지방에 찧는 소소한 킹받음. "으억!" 소리를 내며 3초간 영혼이 이탈합니다. (C등급 컬렉션)`
            })).map((c, i) => {
                const customDesc = [
                    "키높이 양말에 갑자기 구멍이 나서 발가락이 하이파이브를 시도합니다.",
                    "버스를 탔는데 지갑이 보이지 않아 가방 밑바닥을 미친 듯이 수색합니다.",
                    "비 오는 날 정성 들인 고데기 앞머리가 정확히 3초 만에 젖은 미역으로 탈바꿈합니다.",
                    "음악을 들으려 이어폰을 꼈으나, 한쪽만 고장 나 소리가 모노톤으로만 흘러나옵니다.",
                    "새 구두를 개봉했는데, 발뒤꿈치 쓸림 패드를 안 붙여 피를 보게 됩니다.",
                    "따뜻한 물을 붓고 3분을 기다렸으나 표시선을 초과해 세상 싱거운 라면이 완성됩니다.",
                    "스마트폰이 주머니에서 미끄러져 화장실 타일 바닥으로 정확하게 직격 낙하합니다.",
                    "신발을 다 신었는데, 현관문 잠근 줄 알고 다시 들어가야 하는 귀찮은 귀가병.",
                    "카페에서 당당하게 아이스 아메리카노를 받았는데 빨대가 갈라져서 공기 반 커피 반 흡입됩니다.",
                    "카카오톡에 부장님(혹은 부모님)에게 보낼 이모티콘을 엽기 짤방으로 잘못 송출합니다.",
                    "모처럼의 주말 아침, 정체불명의 택배 문자 피싱 전화를 받고 잠에서 깹니다.",
                    "콜라 캔을 뜯는 순간 강하게 흔들렸던 콜라 거품이 온 안면을 정화해 줍니다.",
                    "양치질을 하는 도중, 흰 셔츠 정중앙에 민트색 치약 방울이 번집니다.",
                    "가장 마음에 드는 볼펜을 잡았는데 잉크가 찔끔 나오다가 완전히 단명합니다.",
                    "침대 헤드 부분에 이마를 세게 찍어 강제로 뇌를 흔드는 기상을 겪습니다.",
                    "아끼는 흰색 신발을 처음 신은 날, 버스에서 타인에게 앞코를 정통으로 밟힙니다.",
                    "에스프레소 머신에서 추출하는 순간 물통 물이 똑 떨어져 추출이 중단됩니다.",
                    "유튜브 재생 중에 15초짜리 스킵 불가 광고가 2개 연속으로 편안하게 재생됩니다.",
                    "눈을 다 뜨지도 않고 스킨을 발랐는데 그게 손소독제였습니다. 강렬한 눈매 교정.",
                    "편의점에서 삼각김밥을 뜯는 도중 중간 김 띠가 끊어져 밥만 맨손으로 쥐게 됩니다.",
                    "세면대 수도꼭지를 틀었더니 수압 조절 실패로 물이 정면으로 튀어 배가 젖습니다.",
                    "양말을 신고 욕실에 들어갔다가 전 사람이 튀겨놓은 타일의 습기를 그대로 흡수합니다.",
                    "책상 모서리에 팔꿈치가 부딪혀 강제로 찌릿한 전기 통증 테라피를 받습니다.",
                    "스마트폰을 얼굴 위로 떨어뜨려 정확하게 코뼈를 타격합니다. 눈물이 찔끔.",
                    "엘리베이터가 바로 앞에서 닫혀, 15층까지 왕복하는 것을 눈앞에서 기다립니다.",
                    "방금 깎은 손톱이 살짝 파여서 하루 종일 옷 소매에 걸리적거립니다.",
                    "소중한 아이스크림의 첫 입을 물자마자 땅으로 수직 자유낙하 시킵니다.",
                    "약속 시간 1분 전에 집을 나섰는데 현관 비밀번호가 생각이 안 나 지체됩니다.",
                    "인터넷 기사를 신나게 읽는데 불쑥 튀어나온 광고가 화면 전체를 지배합니다.",
                    "지하철에 앉자마자 옆자리 사람이 엄청난 크기로 졸면서 어깨를 빌려옵니다."
                ];
                c.desc = customDesc[i] || c.desc;
                const customNames = [
                    "구멍 난 키높이 양말", "버스 입구 가방 탈탈", "3초 완성 앞머리 미역", "외로운 반쪽 이어폰",
                    "뒤꿈치 피 터지는 구두", "밍밍한 물 한강 라면", "스마트폰 액정 스케이트", "다시 들어가는 현관문",
                    "바람새는 스플릿 빨대", "카톡 단톡방 참사 유발자", "피싱 문자의 이른 단잠", "탄산 폭탄의 안면 정화",
                    "치약 범벅의 흰색 셔츠", "밀당하는 잉크 단절 볼펜", "이마 조각 헤드 충돌", "첫 차림 밟힌 백구두",
                    "물 떨어진 중간 멈춤 에스프레소", "스킵 불가 광고 2연타", "손소독제 안구 세척", "김 뜯기 실패 삼각김밥",
                    "세면대 수압의 역습", "젖은 양말의 욕실 잔혹사", "팔꿈치 찌릿 전기 테라피", "스마트폰 자유낙하 코뼈 쾅",
                    "눈앞에 닫힌 야속한 엘리베이터", "소매에 걸리는 파인 손톱", "수직 낙하 아이스크림", "머리가 하얘지는 비밀번호",
                    "화면 지배 불쑥 광고", "어깨 동무 졸음 빌런"
                ];
                c.name = `C등급 : ${customNames[i]}` || c.name;
                return c;
            }),
            R: Array.from({length: 20}, (_, i) => ({
                id: `R-${i+1}`,
                name: `R등급 #${i+1}`,
                art: "⏰💥",
                desc: ""
            })).map((r, i) => {
                const descs = [
                    "지하철을 헐떡이며 탔는데, 확인해 보니 반대 방향 열차라 다음 역에서 머쓱하게 내립니다.",
                    "버스 카드를 찍는 순간 단말기에서 우렁차게 '잔액이 부족합니다'가 흘러나와 뒤의 시선이 집중됩니다.",
                    "비싼 돈 들여 액정 필름을 붙였는데 10분 만에 모서리에 실금이 가며 수명이 깎입니다.",
                    "이어폰을 끼고 노래를 흥얼거렸는데 알고 보니 에어팟 연결이 안 되어 폰 스피커로 울려 퍼졌습니다.",
                    "과자를 뜯는 순간 강한 비틀림으로 인해 내용물의 70%가 바닥으로 이주합니다.",
                    "기념일에 새로 입은 슬랙스 가랑이 부위가 앉는 순간 '드르륵' 찢어지며 통풍이 원활해집니다.",
                    "중요한 메일에 이력서를 첨부하지 않은 채 '첨부파일 참조' 문구만 고이 전송합니다.",
                    "외출 후 집에 돌아와 보니 바지 앞 지퍼가 태평양처럼 당당하게 개방되어 있었습니다.",
                    "라면 냄비를 들고 오다가 냄비 받침대가 어긋나 방바닥에 라면 국물 지도를 그립니다.",
                    "공중화장실에 기분 좋게 들어갔으나 휴지가 전혀 없는 냉혹한 진실을 마주합니다.",
                    "커피를 들고 계단을 오르다 헛디뎌 자신의 옷에 강제로 에스프레소 염색을 시도합니다.",
                    "우산을 챙긴 날엔 해가 쨍쨍하고, 우산을 안 챙긴 날엔 뇌우가 쏟아지는 천기누설 법칙.",
                    "비밀번호를 입력하려는데 5회 연속 오류가 나서 모바일 뱅킹이 정지되는 행운을 얻습니다.",
                    "음식 주문 후 1시간을 기다렸으나 매장 사정으로 취소되었다는 문자가 띵똥 날아옵니다.",
                    "미용실에서 '가볍게 다듬어주세요'라고 부탁했으나 귀 밑 3cm 단발령이 선포됩니다.",
                    "새 텀블러를 가방에 세워 두었는데 뚜껑이 어긋나 가방 내부가 강가로 변합니다.",
                    "스마트폰을 변기에 정확한 3점 슛으로 골인시켜 최첨단 워터프루프 테스트를 합니다.",
                    "약속 장소에 30분 일찍 도착해 기다렸는데 알고 보니 날짜가 다음 주였습니다.",
                    "신나게 화장을 하고 나왔는데 코 옆에 거대한 뾰루지가 화산처럼 분출 대기 중입니다.",
                    "중요한 전화 통화를 하던 중 스마트폰 배터리가 1%에서 경고 없이 0%로 사망합니다."
                ];
                const names = [
                    "반대 지하철 머쓱 승객", "잔액 부족 잔인한 삑", "10분 만의 필름 파손", "나홀로 폰 스피커 콘서트",
                    "바닥 피딩 과자 개봉", "가랑이 가을 바람 슬랙스", "메일 껍데기 전송자", "오픈 마인드 지퍼맨",
                    "방바닥 라면 지도 제작자", "무소유 화장실의 명상", "계단 커피 염색 장인", "날씨 요정의 엇박자 우산",
                    "은행 강제 방문 비밀번호 오류", "1시간의 공복 취소 엔딩", "귀 밑 3cm 파격 컷트", "가방 안 작은 텀블러 계곡",
                    "스마트폰 변기 잠수식", "요일 상실 조기 대기자", "코 옆 화산 분출 뾰루지", "배터리 1% 묵언수행"
                ];
                r.desc = descs[i];
                r.name = `R등급 : ${names[i]}`;
                r.art = "🎭";
                return r;
            }),
            RR: Array.from({length: 10}, (_, i) => ({
                id: `RR-${i+1}`,
                name: `RR등급 #${i+1}`,
                art: "🤡",
                desc: ""
            })).map((rr, i) => {
                const descs = [
                    "보건소 인바디 측정기 혹은 병원 검사에서 키가 기적의 148.9cm로 찍혀 뒷자리 반올림 권한을 박탈당합니다.",
                    "여름 밤 불을 끄자마자 앵앵거리는 모기 한 마리. 불을 켜면 어디에도 없고 끄면 귓가에 밀착 마크합니다.",
                    "길을 걷다 옛 동창을 만나 반갑게 아는 척하며 다가갔는데 전혀 모르는 남이었습니다.",
                    "식당에서 반찬을 리필하러 가다가 다리가 꼬여 온 손님 앞에서 고라니 턴을 선보입니다.",
                    "카카오톡 멀티프로필 설정이 풀려, 숨기고 싶었던 흑역사 프로필 사진이 전 직원에게 공개됩니다.",
                    "노트북 충전기를 안 가져와 배터리 12% 상태로 대학교 발표식에 등판합니다.",
                    "가장 아끼는 니트 옷을 세탁기에 돌렸더니 인형 옷 사이즈로 예쁘게 압축되어 나옵니다.",
                    "새로 산 화장품 팩트를 바닥에 떨어뜨려 고운 파우더 가루가 은하수처럼 대기 중에 흩날립니다.",
                    "지하철에서 졸다가 침을 한 줄기 흘렸는데 눈앞의 승객과 정확히 눈이 마주쳤습니다.",
                    "자취방 도어락 배터리가 방전되어 편의점으로 9V 건전지를 수색하러 야간 행군을 떠납니다."
                ];
                const names = [
                    "기적의 148.9cm 판정단", "귓가 모기 영혼의 밀착 마크", "남을 향한 격렬한 동창 인사", "고라니 턴 몸개그맨",
                    "멀티프로필 강제 해제", "12% 배터리 심장 쫄깃 발표", "인형 옷 압축 니트", "팩트 파괴 흩날리는 가루",
                    "안구 공유 침 흘림 졸음러", "도어락 방전 야간 건전지 특공대"
                ];
                rr.desc = descs[i];
                rr.name = `RR등급 : ${names[i]}`;
                return rr;
            }),
            SR: Array.from({length: 7}, (_, i) => ({
                id: `SR-${i+1}`,
                name: `SR등급 #${i+1}`,
                art: "⭐",
                desc: ""
            })).map((sr, i) => {
                const descs = [
                    "민선이의 오리 본능이 너무 강력해져 근처 호수의 오리들이 민선이를 서열 1위로 인식하고 집단 추종합니다.",
                    "카톡 단톡방에서 다른 사람 욕을 적어 올렸는데 하필 본인이 속한 그 톡방이었습니다. (빛의 속도로 읽음)",
                    "안경을 벗었더니 뽀로로 얼굴에서 안경만 지운 넙떠기 펭귄 얼굴이 거울 앞에 선명히 드러납니다.",
                    "길 찾기 네비게이션을 켰으나, 동서남북을 구별하지 못해 북쪽으로 안내하는데 남쪽으로 소신 보행합니다.",
                    "지하철 문이 열릴 때 내리려고 기지개를 켰는데 가방 줄이 문 틈에 끼어 다음 역까지 강제 여행을 갑니다.",
                    "최애 연예인 팬미팅에서 긴장한 나머지 연예인에게 자기 이름을 물어보며 말을 더듬습니다.",
                    "새로 바꾼 프로필 상태메시지에 오타가 나서 '바보'가 아니라 '공식 바보'로 3일간 강제 박제됩니다."
                ];
                const names = [
                    "오리 연대 사령관 추대", "욕설 톡방 자폭 투하", "민낯의 넙떠기 펭귄", "네비 무시 소신 보행",
                    "문 틈 가방 강제 장기 승객", "긴장 폭발 팬미팅 흑역사", "상태메시지 강제 박제 바보"
                ];
                sr.desc = descs[i];
                sr.name = `SR등급 : ${names[i]}`;
                return sr;
            }),
            SSR: Array.from({length: 5}, (_, i) => ({
                id: `SSR-${i+1}`,
                name: `SSR등급 #${i+1}`,
                art: "🔥🔥",
                desc: ""
            })).map((ssr, i) => {
                const descs = [
                    "민선이의 공식 바보 인증서가 발간되어 네이버 실시간 검색어 1위에 등극하는 기염을 토합니다.",
                    "물을 마시는 아주 간단한 과정조차 기도로 들어가, 5분 동안 팝콘 터지듯 기침을 유발합니다.",
                    "야외에서 말을 꺼내자마자 도톰한 입술 사이로 지나가던 초파리가 자석처럼 빨려 들어갑니다.",
                    "신발 밑창에 커다란 껌이 붙어 걷는 곳마다 쩍쩍 소리를 내며 동네 모든 먼지를 회수합니다.",
                    "중요한 화상 면접이나 회의 도중 뒤에 있는 옷걸이의 우스꽝스러운 잠옷이 고스란히 화면을 장식합니다."
                ];
                const names = [
                    "실검 1위 공식 바보 인증", "기도 침공 사레 폭풍", "입술 자석 날파리 블랙홀", "도시 청소부 껌 딱지", "화상 카메라 우스꽝 백그라운드"
                ];
                ssr.desc = descs[i];
                ssr.name = `SSR등급 : ${names[i]}`;
                return ssr;
            }),
            UR: Array.from({length: 4}, (_, i) => ({
                id: `UR-${i+1}`,
                name: `UR등급 #${i+1}`,
                art: "🔮⚡",
                desc: ""
            })).map((ur, i) => {
                const descs = [
                    "초등학생용 뽀로로 상식 모의고사 1단계 '크롱의 대사(크롱크롱)'를 틀려 뽀로로 연합에서 퇴출 조치됩니다.",
                    "화면 속 키보드가 당신의 저조한 지능을 비웃듯 타이핑할 때마다 랜덤으로 도망치며 엇박자를 냅니다.",
                    "외출 전 향수를 뿌린다는 게 에프킬라를 머리에 분사해 하루 종일 해충 청정 구역이 됩니다.",
                    "스마트 워치가 당신의 뇌 활동 상태를 감지하더니 '현재 수면 혹은 혼수 상태'로 오인하고 경보를 울립니다."
                ];
                const names = [
                    "뽀로로 고증 시험 영구 탈락", "도망 다니는 엇박 키보드", "해충 청정 에프킬라 헤어", "혼수 오인 스마트 워치 경보"
                ];
                ur.desc = descs[i];
                ur.name = `UR등급 : ${names[i]}`;
                return ur;
            }),
            SUR: Array.from({length: 3}, (_, i) => ({
                id: `SUR-${i+1}`,
                name: `SUR등급 #${i+1}`,
                art: "🌌🌈",
                desc: ""
            })).map((sur, i) => {
                const descs = [
                    "민선이 전용 계단. 밟을 때마다 계단 높이가 민선이 다리 길이에 비례해 높아지는 요술 계단에 갇힙니다.",
                    "전국의 모든 오리 군단이 민선이의 도톰한 부리 입술을 동경하여 집 마당에 가두 시위를 벌입니다.",
                    "바보력이 임계점을 돌파해 지나가는 고양이마저 민선이의 눈빛을 보더니 한심하다는 듯 혀를 찹니다."
                ];
                const names = [
                    "무한 비례 요술 계단", "부리 연대 광장 시위대", "길고양이의 한심 눈빛 혀쯧"
                ];
                sur.desc = descs[i];
                sur.name = `SUR등급 : ${names[i]}`;
                return sur;
            }),
            GOAT: [
                {
                    id: "GOAT-1",
                    name: "GOAT등급 : 👑 우주 최강 킹받는 완전체 민선 👑",
                    art: "👑🐐🌌",
                    desc: "축하합니다! 숏다리 + 넙뜨기 뽀로로 + 꽥꽥오리 + IQ 2.5 공식 바보 인증이 완벽하게 퓨전 된 궁극의 민선 카드를 뽑았습니다. 소장 즉시 민선이를 평생 무제한으로 놀릴 수 있는 불합리한 마법 권한이 부여됩니다."
                }
            ]
        };

        // Load custom card overrides from localStorage
        const customCards = JSON.parse(localStorage.getItem('custom_cards'));
        if (customCards) {
            Object.keys(customCards).forEach(grade => {
                if (cardDatabase[grade]) {
                    customCards[grade].forEach(customCard => {
                        const idx = cardDatabase[grade].findIndex(c => c.id === customCard.id);
                        if (idx >= 0) {
                            cardDatabase[grade][idx] = { ...cardDatabase[grade][idx], ...customCard };
                        }
                    });
                }
            });
        }

        // Save active_cards to localStorage so the admin page can inspect it!
        localStorage.setItem('active_cards', JSON.stringify(cardDatabase));

        // Flatten card database into a list of 80 cards
        const allCardsList = [];
        Object.keys(cardDatabase).forEach(grade => {
            cardDatabase[grade].forEach(c => {
                allCardsList.push({ ...c, grade: grade });
            });
        });

        // Update Inventory UI function
        const updateInventoryUI = () => {
            const inventoryGrid = document.getElementById('inventory-grid');
            const inventoryProgress = document.getElementById('inventory-progress');
            if (!inventoryGrid) return;

            inventoryGrid.innerHTML = '';
            let collectedCount = 0;

            allCardsList.forEach(card => {
                const quantity = stats.inventory[card.id] || 0;
                const isUnlocked = quantity > 0;
                
                if (isUnlocked) collectedCount++;

                const item = document.createElement('div');
                item.className = `inventory-item ${isUnlocked ? 'unlocked' : ''} ${isUnlocked ? 'grade-' + card.grade : ''}`;
                
                if (isUnlocked) {
                    item.innerHTML = `
                        <span class="count-badge">x${quantity}</span>
                        <span class="inv-grade">${card.grade}</span>
                        <div class="inv-art">${card.art}</div>
                        <div class="inv-name">${card.name.split(' : ')[1] || card.name}</div>
                    `;
                    // Click unlocked item to preview in main window
                    item.addEventListener('click', () => {
                        const multiCardResults = document.getElementById('multi-card-results');
                        if (multiCardResults) multiCardResults.style.display = 'none';
                        
                        machineIdle.style.display = 'none';
                        cardContainer.style.display = 'block';
                        cardInner.classList.remove('flipped');
                        
                        cardBack.className = `gacha-card-back grade-${card.grade}`;
                        cardBack.innerHTML = `
                            <div class="card-grade-badge">${card.grade}</div>
                            <div class="card-art">${card.art}</div>
                            <div class="card-title">${card.name}</div>
                            <div class="card-desc">${card.desc}</div>
                            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.4); font-family: var(--font-outfit);">ID: ${card.id}</div>
                        `;
                        
                        setTimeout(() => {
                            cardInner.classList.add('flipped');
                            playGradeSound(card.grade);
                        }, 100);
                    });
                } else {
                    item.innerHTML = `
                        <span class="inv-grade" style="color: #4a5568;">???</span>
                        <div class="inv-art">🔒</div>
                        <div class="inv-name">???</div>
                    `;
                }
                
                inventoryGrid.appendChild(item);
            });

            if (inventoryProgress) {
                inventoryProgress.innerText = `${collectedCount} / ${allCardsList.length} 수집됨`;
            }
        };

        // Draw Logic
        const getSingleRoll = () => {
            const rand = Math.random() * 100;
            let gradeSelected = 'C';

            const defaultOdds = { C: 40, R: 25, RR: 15, SR: 10, SSR: 5, UR: 3.5, SUR: 1.4, GOAT: 0.1 };
            const odds = JSON.parse(localStorage.getItem('gacha_odds')) || defaultOdds;

            let sum = 0;
            const grades = ['GOAT', 'SUR', 'UR', 'SSR', 'SR', 'RR', 'R', 'C'];
            
            for (let g of grades) {
                sum += odds[g];
                if (rand <= sum) {
                    gradeSelected = g;
                    break;
                }
            }

            const pool = cardDatabase[gradeSelected];
            const randomIndex = Math.floor(Math.random() * pool.length);
            const cardDrawn = pool[randomIndex];

            return { grade: gradeSelected, card: cardDrawn };
        };

        const drawCard = () => {
            const roll = getSingleRoll();
            
            // Update stats & inventory
            stats.total += 1;
            stats[roll.grade] += 1;
            stats.inventory[roll.card.id] = (stats.inventory[roll.card.id] || 0) + 1;
            saveStats();
            updateStatsUI();
            updateInventoryUI();

            // Display Card Front (Reset flip)
            const multiCardResults = document.getElementById('multi-card-results');
            if (multiCardResults) multiCardResults.style.display = 'none';
            
            machineIdle.style.display = 'none';
            cardContainer.style.display = 'block';
            cardInner.classList.remove('flipped');

            // Render Card Back details (the face showing drawn details)
            cardBack.className = `gacha-card-back grade-${roll.grade}`;
            cardBack.innerHTML = `
                <div class="card-grade-badge">${roll.grade}</div>
                <div class="card-art">${roll.card.art}</div>
                <div class="card-title">${roll.card.name}</div>
                <div class="card-desc">${roll.card.desc}</div>
                <div style="font-size: 0.75rem; color: rgba(255,255,255,0.4); font-family: var(--font-outfit);">ID: ${roll.card.id}</div>
            `;

            // Trigger card reveal flip animation after a small delay
            setTimeout(() => {
                cardInner.classList.add('flipped');
                playGradeSound(roll.grade);
            }, 100);
        };

        const draw10Cards = () => {
            const results = [];
            let highestGrade = 'C';
            const gradePriority = { C: 0, R: 1, RR: 2, SR: 3, SSR: 4, UR: 5, SUR: 6, GOAT: 7 };

            // Perform 10 rolls
            for (let k = 0; k < 10; k++) {
                const roll = getSingleRoll();
                stats.total += 1;
                stats[roll.grade] += 1;
                stats.inventory[roll.card.id] = (stats.inventory[roll.card.id] || 0) + 1;
                results.push(roll);

                if (gradePriority[roll.grade] > gradePriority[highestGrade]) {
                    highestGrade = roll.grade;
                }
            }

            saveStats();
            updateStatsUI();
            updateInventoryUI();

            // Setup display
            machineIdle.style.display = 'none';
            cardContainer.style.display = 'none';
            
            const multiCardResults = document.getElementById('multi-card-results');
            const resultsGrid = document.getElementById('results-grid');
            
            if (multiCardResults && resultsGrid) {
                resultsGrid.innerHTML = '';
                multiCardResults.style.display = 'block';

                results.forEach((roll, idx) => {
                    const item = document.createElement('div');
                    item.className = `result-item grade-${roll.grade}`;
                    item.style.animationDelay = `${idx * 0.08}s`;
                    item.innerHTML = `
                        <span class="badge">${roll.grade}</span>
                        <div class="icon">${roll.card.art}</div>
                        <div class="name">${roll.card.name.split(' : ')[1] || roll.card.name}</div>
                    `;
                    resultsGrid.appendChild(item);
                });

                // Play the sound of the highest grade drawn
                playGradeSound(highestGrade);
            }
        };

        // Synthesize Gacha Grade Sound
        const playGradeSound = (grade) => {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const now = ctx.currentTime;
            
            if (grade === 'GOAT') {
                const scale = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
                scale.forEach((freq, idx) => {
                    setTimeout(() => {
                        playSynthTone(freq, 0.3);
                    }, idx * 100);
                });
                startConfetti();
                const canvas = document.getElementById('canvas-confetti');
                if (canvas) canvas.style.display = 'block';
            } else if (grade === 'SUR' || grade === 'UR') {
                playSynthTone(440, 0.15);
                setTimeout(() => playSynthTone(554.37, 0.15), 100);
                setTimeout(() => playSynthTone(659.25, 0.15), 200);
                setTimeout(() => playSynthTone(880, 0.3), 300);
            } else if (grade === 'SSR' || grade === 'SR') {
                playSynthTone(523.25, 0.1);
                setTimeout(() => playSynthTone(783.99, 0.2), 100);
            } else {
                playSynthTone(329.63, 0.1);
            }
        };

        // Draw buttons listener
        btnDraw1.addEventListener('click', () => {
            drawCard();
        });

        btnDraw10.addEventListener('click', () => {
            draw10Cards();
        });

        // Close Results Button
        const btnCloseResults = document.getElementById('btn-close-results');
        if (btnCloseResults) {
            btnCloseResults.addEventListener('click', () => {
                const multiCardResults = document.getElementById('multi-card-results');
                if (multiCardResults) multiCardResults.style.display = 'none';
                
                // Hide confetti if no longer needed
                const canvas = document.getElementById('canvas-confetti');
                if (canvas) canvas.style.display = 'none';
                
                machineIdle.style.display = 'flex';
                playSynthTone(300, 0.05);
            });
        }

        // Reset Inventory Button
        const btnResetInventory = document.getElementById('btn-reset-inventory');
        if (btnResetInventory) {
            btnResetInventory.addEventListener('click', () => {
                if (confirm("정말로 수집 데이터와 통계를 초기화하시겠습니까?")) {
                    stats = {
                        total: 0,
                        C: 0, R: 0, RR: 0, SR: 0, SSR: 0, UR: 0, SUR: 0, GOAT: 0,
                        inventory: {}
                    };
                    saveStats();
                    updateStatsUI();
                    updateInventoryUI();
                    
                    const multiCardResults = document.getElementById('multi-card-results');
                    if (multiCardResults) multiCardResults.style.display = 'none';
                    cardContainer.style.display = 'none';
                    machineIdle.style.display = 'flex';
                    playSynthTone(200, 0.15);
                }
            });
        }

        // Click card to flip it back and forth manually
        cardInner.addEventListener('click', () => {
            cardInner.classList.toggle('flipped');
            playSynthTone(400, 0.05);
        });

        // Render Inventory on Load
        updateInventoryUI();
    }
});

// Helper Audio Synth Tone
function playSynthTone(freq, duration) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch(e) {
        console.warn("Audio Context failed to start (interaction required).");
    }
}

// Fanfare tone
function playFanfareTone(freq, duration) {
    playSynthTone(freq, duration);
}

// Victory/Funny fanfare sequence
function playFoolFanfare() {
    const notes = [
        {f: 261.63, d: 0.15, t: 0},
        {f: 329.63, d: 0.15, t: 150},
        {f: 392.00, d: 0.15, t: 300},
        {f: 523.25, d: 0.4, t: 450}
    ];
    
    notes.forEach(note => {
        setTimeout(() => {
            playSynthTone(note.f, note.d);
        }, note.t);
    });
}

// Simple Canvas Confetti Generator
function startConfetti() {
    const canvas = document.getElementById('canvas-confetti');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const colors = ['#00f2fe', '#4facfe', '#ff007f', '#ffd700', '#00ff66'];
    const confettiCount = 150;
    const particles = [];
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * -canvas.height - 20;
            this.size = Math.random() * 8 + 5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.speed = Math.random() * 3 + 2;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 4 - 2;
            this.wobble = Math.random() * 10;
        }
        
        update() {
            this.y += this.speed;
            this.rotation += this.rotationSpeed;
            this.x += Math.sin(this.y / 30) * 0.5;
            
            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            ctx.restore();
        }
    }
    
    for (let i = 0; i < confettiCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
