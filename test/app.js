const profiles = [
  { id: 1, name: "김서아", role: "브랜드 디자이너", category: "design", categoryName: "디자인", location: "서울", image: "photo-1534528741775-53994a69daeb", bio: "브랜드의 첫인상부터 마지막 디테일까지 만들어요.", tags: ["브랜딩", "아트디렉션", "Figma"], price: "30만원~", availability: "의뢰 가능", rating: "5.0", reviews: 18 },
  { id: 2, name: "이준호", role: "프로덕트 디자이너", category: "design", categoryName: "디자인", location: "서울", image: "photo-1500648767791-00dcc994a43e", bio: "사람과 제품 사이의 좋은 경험을 디자인합니다.", tags: ["UX/UI", "프로덕트", "웹"], price: "협의 가능", availability: "의뢰 가능", rating: "4.9", reviews: 12 },
  { id: 3, name: "박민지", role: "포토그래퍼 · 비주얼 아티스트", category: "photo", categoryName: "사진 · 영상", location: "부산", image: "photo-1531123897727-8f129e1688ce", bio: "일상의 반짝이는 순간을 사진에 담습니다.", tags: ["인물 사진", "에디토리얼", "필름"], price: "20만원~", availability: "의뢰 불가", rating: "5.0", reviews: 24 },
  { id: 4, name: "최도윤", role: "풀스택 개발자", category: "development", categoryName: "개발 · 기술", location: "서울", image: "photo-1506794778202-cad84cf45f1d", bio: "아이디어를 빠르고 단단한 제품으로 만들어요.", tags: ["React", "MVP", "웹앱"], price: "협의 가능", availability: "의뢰 가능", rating: "4.8", reviews: 9 },
  { id: 5, name: "정하린", role: "콘텐츠 에디터 · 카피라이터", category: "writing", categoryName: "글 · 콘텐츠", location: "제주", image: "photo-1524250502761-1ac6f2e30d43", bio: "브랜드의 목소리를 찾고 이야기를 씁니다.", tags: ["브랜드 카피", "에디팅", "인터뷰"], price: "15만원~", availability: "의뢰 가능", rating: "5.0", reviews: 15 },
  { id: 6, name: "윤지수", role: "모션 그래픽 디자이너", category: "photo", categoryName: "사진 · 영상", location: "서울", image: "photo-1524504388940-b1c1722653e1", bio: "작은 움직임으로 큰 인상을 만들어요.", tags: ["모션", "After Effects", "3D"], price: "25만원~", availability: "의뢰 가능", rating: "4.9", reviews: 11 },
  { id: 7, name: "한태오", role: "프로듀서 · 사운드 디자이너", category: "music", categoryName: "음악 · 사운드", location: "서울", image: "photo-1507591064344-4c6ce005b128", bio: "브랜드와 영상에 어울리는 소리를 설계합니다.", tags: ["작곡", "사운드 로고", "믹싱"], price: "20만원~", availability: "의뢰 가능", rating: "4.9", reviews: 8 },
  { id: 8, name: "오수빈", role: "일러스트레이터", category: "design", categoryName: "디자인", location: "대전", image: "photo-1544005313-94ddf0286df2", bio: "기분 좋은 색과 모양으로 이야기를 그려요.", tags: ["일러스트", "캐릭터", "출판"], price: "12만원~", availability: "의뢰 가능", rating: "5.0", reviews: 20 },
  { id: 9, name: "강현우", role: "브랜드 콘텐츠 크리에이터", category: "writing", categoryName: "글 · 콘텐츠", location: "서울", image: "photo-1517841905240-472988babdf9", bio: "사람들이 저장하고 싶은 콘텐츠를 기획해요.", tags: ["콘텐츠 전략", "SNS", "브랜드"], price: "협의 가능", availability: "의뢰 가능", rating: "4.8", reviews: 7 },
  { id: 10, name: "문예진", role: "영상 감독 · 에디터", category: "photo", categoryName: "사진 · 영상", location: "인천", image: "photo-1534528741775-53994a69daeb", bio: "브랜드의 이야기를 감각적인 영상으로 전합니다.", tags: ["브랜드 필름", "촬영", "편집"], price: "35만원~", availability: "의뢰 불가", rating: "4.9", reviews: 13 },
  { id: 11, name: "백시온", role: "프론트엔드 개발자", category: "development", categoryName: "개발 · 기술", location: "서울", image: "photo-1500648767791-00dcc994a43e", bio: "매끄럽고 접근성 좋은 웹 경험을 만들어요.", tags: ["React", "접근성", "인터랙션"], price: "협의 가능", availability: "의뢰 가능", rating: "4.8", reviews: 6 },
  { id: 12, name: "조다은", role: "싱어송라이터 · 작곡가", category: "music", categoryName: "음악 · 사운드", location: "서울", image: "photo-1531123897727-8f129e1688ce", bio: "따뜻한 멜로디와 솔직한 가사를 씁니다.", tags: ["작곡", "보컬", "OST"], price: "협의 가능", availability: "의뢰 가능", rating: "5.0", reviews: 10 },
  { id: 13, type: "team", recruiting: true, recruitmentRoles: [{ title: "브랜드 디자이너", count: 1, locationCondition: "서울 대면 협업, 일부 원격 가능", details: "브랜딩 프로젝트 경험이 있고 Figma를 능숙하게 다루는 분을 찾습니다.\n브랜드 아이덴티티와 그래픽 제작을 함께 진행합니다." }], name: "스튜디오 모노", role: "브랜딩 · 그래픽 디자인 팀", category: "design", categoryName: "디자인", location: "서울", image: "photo-1524758631624-e2822e304c36", bio: "전략부터 비주얼까지, 오래 기억되는 브랜드를 함께 만듭니다.", tags: ["브랜딩", "그래픽", "패키지", "아트디렉션"], price: "80만원~", availability: "의뢰 가능", rating: "5.0", reviews: 32, members: [{ name: "김서아", role: "브랜드 디렉터", image: "photo-1534528741775-53994a69daeb" }, { name: "이준호", role: "그래픽 디자이너", image: "photo-1500648767791-00dcc994a43e" }, { name: "오수빈", role: "일러스트레이터", image: "photo-1544005313-94ddf0286df2" }] },
  { id: 14, type: "team", name: "코너스 필름", role: "영상 제작 · 사진 스튜디오", category: "photo", categoryName: "사진 · 영상", location: "부산", image: "photo-1492619375914-88005aa9e8fb", bio: "작은 브랜드의 진심을 영상과 이미지로 기록합니다.", tags: ["브랜드 필름", "사진", "촬영", "편집"], price: "120만원~", availability: "작업 중", rating: "4.9", reviews: 21, members: [{ name: "문예진", role: "영상 감독", image: "photo-1534528741775-53994a69daeb" }, { name: "박민지", role: "포토그래퍼", image: "photo-1531123897727-8f129e1688ce" }] },
  { id: 15, type: "team", name: "모노레일 랩", role: "디지털 프로덕트 팀", category: "development", categoryName: "개발 · 기술", location: "서울", image: "photo-1497366754035-f200968a6e72", bio: "기획과 디자인, 개발을 한 팀에서 연결해 제품을 출시합니다.", tags: ["MVP", "React", "UX/UI", "프로덕트"], price: "협의 가능", availability: "의뢰 가능", rating: "4.9", reviews: 16, members: [{ name: "백시온", role: "프론트엔드 개발자", image: "photo-1500648767791-00dcc994a43e" }, { name: "최도윤", role: "풀스택 개발자", image: "photo-1506794778202-cad84cf45f1d" }, { name: "이준호", role: "프로덕트 디자이너", image: "photo-1500648767791-00dcc994a43e" }] },
  { id: 17, type: "team", name: "넥스트메이커스", role: "브랜드 경험 통합 제작팀", category: "design", categoryName: "디자인", location: "서울", image: "photo-1497366754035-f200968a6e72", bio: "전략, 디자인, 콘텐츠, 개발을 연결해 브랜드의 다음 경험을 만듭니다.", tags: ["브랜딩", "UX/UI", "콘텐츠", "웹 개발"], price: "협의 가능", availability: "의뢰 가능", rating: "4.9", reviews: 14, members: [{ profileId: 1, name: "김서아", role: "브랜드 디렉터", image: "photo-1534528741775-53994a69daeb" }, { profileId: 2, name: "이준호", role: "프로덕트 디자이너", image: "photo-1500648767791-00dcc994a43e" }, { profileId: 4, name: "최도윤", role: "풀스택 개발자", image: "photo-1506794778202-cad84cf45f1d" }, { profileId: 5, name: "정하린", role: "콘텐츠 에디터", image: "photo-1524250502761-1ac6f2e30d43" }, { profileId: 6, name: "윤지수", role: "모션 디자이너", image: "photo-1524504388940-b1c1722653e1" }, { profileId: 8, name: "오수빈", role: "일러스트레이터", image: "photo-1544005313-94ddf0286df2" }, { name: "강현우", role: "브랜드 콘텐츠 크리에이터", image: "photo-1517841905240-472988babdf9" }, { name: "백시온", role: "프론트엔드 개발자", image: "photo-1500648767791-00dcc994a43e" }, { name: "문예진", role: "영상 감독 · 에디터", image: "photo-1534528741775-53994a69daeb" }, { name: "한태오", role: "사운드 디자이너", image: "photo-1507591064344-4c6ce005b128" }] }
];

const assets = [
  { title: "브랜드 시작 키트", maker: "김서아 · 브랜드 디자이너", type: "템플릿", price: "₩18,000", image: "photo-1558655146-d09347e92766" },
  { title: "Sunday — Lightroom Preset", maker: "박민지 · 포토그래퍼", type: "디지털 에셋", price: "₩12,000", image: "photo-1470252649378-9c29740c9fa8" },
  { title: "좋은 문장을 쓰는 법", maker: "정하린 · 콘텐츠 에디터", type: "가이드", price: "₩9,000", image: "photo-1455390582262-044cdead277a" },
  { title: "Soft Shapes 아이콘 팩", maker: "오수빈 · 일러스트레이터", type: "디지털 에셋", price: "₩7,500", image: "photo-1557683316-973673baf926" }
];

const imageUrl = (id, width = 560) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
const grid = document.querySelector("#talentGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const emptyState = document.querySelector("#emptyState");
const modalBackdrop = document.querySelector("#modalBackdrop");
const modalContent = document.querySelector("#modalContent");
let selectedCategory = "all";
let query = "";
let toastTimer;
let projectRequestDraft = null;
let projectAttachments = [];
let returnToMatches = false;
let preselectedRequestProfileId = null;
let interestedProfileIds = new Set();
let profileInterestCounts = new Map();
let routeHistory = [window.location.hash || "#"];
let navigatingBack = false;
let pendingTeamApplicationProfileId = null;

profiles.forEach((profile) => profileInterestCounts.set(profile.id, profile.interestCount ?? (12 + profile.id * 7)));

function restoreInterestState() {
  try {
    const savedState = JSON.parse(localStorage.getItem("profileHubInterestState") || "null");
    if (!savedState) return;
    if (Array.isArray(savedState.likedProfileIds)) {
      interestedProfileIds = new Set(savedState.likedProfileIds.filter(Number.isInteger));
    }
    if (savedState.counts && typeof savedState.counts === "object" && !Array.isArray(savedState.counts)) {
      Object.entries(savedState.counts).forEach(([id, count]) => {
        if (Number.isInteger(Number(id)) && Number.isInteger(count) && count >= 0) profileInterestCounts.set(Number(id), count);
      });
      document.querySelector("#appBackButton").addEventListener("click", handleAppBack);
    }
  } catch (error) {
    console.error("Could not restore profile interest counts.", error);
    showToast("관심 프로필 정보를 불러오지 못했어요.");
  }
}

function getProfileInterestCount(profile) {
  return profileInterestCounts.get(profile.id) ?? profile.interestCount ?? 0;
}

function toggleProfileInterest(profileId) {
  const profile = profiles.find((item) => item.id === profileId);
  if (!profile) return;
  const wasInterested = interestedProfileIds.has(profileId);
  const nextInterests = new Set(interestedProfileIds);
  if (wasInterested) nextInterests.delete(profileId);
  else nextInterests.add(profileId);
  const nextCounts = new Map(profileInterestCounts);
  nextCounts.set(profileId, Math.max(0, getProfileInterestCount(profile) + (wasInterested ? -1 : 1)));
  try {
    localStorage.setItem("profileHubInterestState", JSON.stringify({
      likedProfileIds: [...nextInterests],
      counts: Object.fromEntries(nextCounts)
    }));
  } catch (error) {
    console.error("Could not save profile interest.", error);
    showToast("관심 표시를 저장하지 못했어요. 브라우저 저장 공간을 확인해주세요.");
    return;
  }
  interestedProfileIds = nextInterests;
  profileInterestCounts = nextCounts;
  renderProfiles();
  const visibleProfile = profiles.find((item) => item.id === Number(window.location.hash.match(/^#profile\/(\d+)$/)?.[1]));
  if (visibleProfile) renderProfilePage(visibleProfile);
  showToast(wasInterested ? "관심 표시를 취소했어요." : "관심 프로필에 저장했어요.");
}

function normalizeAvailability(status) {
  if (typeof status !== "string") return "의뢰 가능";
  if (status.includes("작업 중")) return "작업 중";
  if (status.includes("의뢰 불가")) return "의뢰 불가";
  return "의뢰 가능";
}

function isRequestUnavailable(profile) {
  return normalizeAvailability(profile?.availability) === "의뢰 불가";
}

function getAvailabilityClass(status) {
  const normalized = normalizeAvailability(status);
  return normalized === "작업 중" ? "busy" : normalized === "의뢰 불가" ? "unavailable" : "available";
}

function normalizeRecruitmentRoles(roles) {
  if (!Array.isArray(roles)) {
    if (typeof roles !== "string") return [];
    roles = roles.split(/\r?\n/).map((title) => ({ title, count: 1, details: "" }));
  }
  return roles.map((role) => typeof role === "string"
    ? { title: role.trim(), count: 1, details: "" }
    : {
        title: typeof role?.title === "string" ? role.title.trim() : "",
        count: Number.isInteger(Number(role?.count)) && Number(role.count) > 0 ? Number(role.count) : 1,
        details: typeof role?.details === "string" ? role.details.trim() : "",
        locationCondition: typeof role?.locationCondition === "string" ? role.locationCondition.trim() : ""
      }).filter((role) => role.title);
}

function recruitmentRoleButton(role, index, teamId) {
  const details = [role.locationCondition, `${role.count}명 모집`].filter(Boolean).join(" · ");
  return `<button class="recruitment-role-link" type="button" data-recruitment-role="${index}" data-recruitment-team="${teamId}" aria-label="${escapeHtml(role.title)} 모집 상세 보기">${escapeHtml(role.title)} <span>${escapeHtml(details)} · 상세 보기 ↗</span></button>`;
}

function openRecruitmentRoleDetails(team, role) {
  if (!team || !role) return;
  openModal(`
    <div class="recruitment-role-modal">
      <div class="eyebrow section-eyebrow">${escapeHtml(team.name)} · 팀원 모집</div>
      <h2 id="modalTitle">${escapeHtml(role.title)}</h2>
      <span class="recruiting-card-badge">${role.count}명 모집 중</span>
      ${role.locationCondition ? `<div class="recruitment-location-condition"><strong>활동 지역 조건</strong><span>${escapeHtml(role.locationCondition)}</span></div>` : ""}
      <h3>모집 분야와 조건</h3>
      <p>${escapeHtml(role.details || "상세 모집 조건이 아직 등록되지 않았어요. 팀에 문의해 자세한 내용을 확인해주세요.").replace(/\n/g, "<br />")}</p>
      <button class="button button-dark modal-form-submit" type="button" data-close-recruitment-details>확인</button>
    </div>
  `);
}

function renderProfiles() {
  const searchTerm = query.trim().toLocaleLowerCase("ko");
  const matching = profiles.filter((profile) => {
    const categoryMatches = selectedCategory === "all" || profile.category === selectedCategory;
    const members = (profile.members || []).map((member) => `${member.name} ${member.role}`).join(" ");
    const recruitment = normalizeRecruitmentRoles(profile.recruitmentRoles).map((role) => `${role.title} ${role.details} ${role.locationCondition}`).join(" ");
    const text = `${profile.name} ${profile.role} ${profile.categoryName} ${profile.bio} ${profile.tags.join(" ")} ${members} ${recruitment}`.toLocaleLowerCase("ko");
    return categoryMatches && (!searchTerm || text.includes(searchTerm));
  }).sort((a, b) => Number(normalizeAvailability(a.availability) === "의뢰 불가") - Number(normalizeAvailability(b.availability) === "의뢰 불가"));
  grid.innerHTML = matching.map((profile) => `
    <article class="talent-card ${normalizeAvailability(profile.availability) === "의뢰 불가" ? "unavailable-profile" : ""}">
      <div class="card-photo">
        <button class="profile-open" data-profile="${profile.id}" aria-label="${profile.name} 프로필 확인">
          <img src="${imageUrl(profile.image, 520)}" alt="${profile.name} 프로필 사진" loading="lazy" />
        </button>
        <span class="availability availability-${getAvailabilityClass(profile.availability)}">${normalizeAvailability(profile.availability)}</span>
        <button class="bookmark ${interestedProfileIds.has(profile.id) ? "saved" : ""}" data-bookmark="${profile.id}" aria-label="${profile.name} 관심 ${getProfileInterestCount(profile)}명" aria-pressed="${interestedProfileIds.has(profile.id)}">${interestedProfileIds.has(profile.id) ? "♥" : "♡"} <span>${getProfileInterestCount(profile)}</span></button>
      </div>
      <div class="card-body ${profile.type === "team" ? "team-card-body" : "personal-card-body"}">
        <div class="card-title-row"><h3>${profile.name}</h3></div>
        <p class="card-role">${profile.role}</p>
        <div class="team-card-badges ${profile.type === "team" ? "" : "team-card-badges-empty"}" ${profile.type === "team" ? "" : 'aria-hidden="true"'}>${profile.type === "team" ? `<span class="profile-type-badge">TEAM · ${profile.members.length}명</span>${profile.recruiting ? '<span class="recruiting-card-badge">팀원 모집 중</span>' : ""}` : ""}</div>
        <p class="card-bio">${profile.bio}</p>
        <div class="tag-list">${profile.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="card-footer">
          <span class="card-price">의뢰 <strong>${profile.price}</strong></span>
          <div class="card-actions">
            <button class="contact-button" data-contact="${profile.id}">문의하기</button>
            <button class="profile-confirm-button" data-view-profile="${profile.id}">프로필 확인</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
  document.querySelector('.chip[data-category="all"] span').textContent = String(profiles.length);
  emptyState.hidden = matching.length > 0;
  grid.hidden = matching.length === 0;
}

const profileProjects = {
  1: [
    { title: "오후의 식탁", type: "브랜드 아이덴티티", image: "photo-1558655146-d09347e92766" },
    { title: "Slow Sunday", type: "패키지 · 아트디렉션", image: "photo-1544816155-12df9643f363" },
    { title: "Morrow Studio", type: "디지털 브랜딩", image: "photo-1557683316-973673baf926" }
  ],
  2: [
    { title: "Morrow — 더 나은 하루", type: "프로덕트 디자인", image: "photo-1558655146-9f40138edfeb" },
    { title: "동네수집", type: "UX 리서치 · 모바일 앱", image: "photo-1559028012-481c04fa702d" },
    { title: "일의 감각", type: "웹 경험 디자인", image: "photo-1460925895917-afdab827c52f" }
  ],
  3: [
    { title: "빛이 머무는 시간", type: "포트레이트 · 에디토리얼", image: "photo-1470252649378-9c29740c9fa8" },
    { title: "Sunday Market", type: "브랜드 캠페인", image: "photo-1490481651871-ab68de25d43d" },
    { title: "우리의 계절", type: "필름 사진집", image: "photo-1470770841072-f978cf4d019e" }
  ],
  4: [
    { title: "Moa — 작은 팀을 위한 도구", type: "MVP · 웹앱", image: "photo-1460925895917-afdab827c52f" },
    { title: "Local Table", type: "커뮤니티 플랫폼", image: "photo-1559028012-481c04fa702d" },
    { title: "Open Archive", type: "API · 풀스택 개발", image: "photo-1518770660439-4636190af475" }
  ],
  5: [
    { title: "매일의 온도", type: "브랜드 스토리 · 카피", image: "photo-1455390582262-044cdead277a" },
    { title: "사람과 브랜드 사이", type: "인터뷰 · 에디팅", image: "photo-1455390582262-044cdead277a" },
    { title: "제주에서 보낸 편지", type: "뉴스레터 · 콘텐츠", image: "photo-1470252649378-9c29740c9fa8" }
  ],
  6: [
    { title: "Shape of Days", type: "모션 아이덴티티", image: "photo-1557683316-973673baf926" },
    { title: "Little by Little", type: "3D · 브랜드 필름", image: "photo-1550745165-9bc0b252726f" },
    { title: "Everyday Objects", type: "타이틀 시퀀스", image: "photo-1558655146-d09347e92766" }
  ],
  7: [
    { title: "Soft Signal", type: "브랜드 사운드", image: "photo-1470225620780-dba8ba36b745" },
    { title: "밤의 산책", type: "영상 음악 · 믹싱", image: "photo-1516280440614-37939bbacd81" },
    { title: "Small Things", type: "작곡 · 사운드 디자인", image: "photo-1511379938547-c1f69419868d" }
  ],
  8: [
    { title: "작은 정원 친구들", type: "캐릭터 · 일러스트", image: "photo-1513364776144-60967b0f800f" },
    { title: "오늘의 모양", type: "에디토리얼 일러스트", image: "photo-1541961017774-22349e4a1262" },
    { title: "Soft Shapes", type: "디지털 에셋 · 아이콘", image: "photo-1557683316-973673baf926" }
  ],
  9: [
    { title: "한 문장 브랜드", type: "콘텐츠 전략", image: "photo-1455390582262-044cdead277a" },
    { title: "고요한 취향 클럽", type: "SNS · 커뮤니티 콘텐츠", image: "photo-1490481651871-ab68de25d43d" },
    { title: "매일의 발견", type: "브랜드 에디토리얼", image: "photo-1470252649378-9c29740c9fa8" }
  ],
  10: [
    { title: "우리가 머무는 곳", type: "브랜드 필름", image: "photo-1492619375914-88005aa9e8fb" },
    { title: "Room to Grow", type: "캠페인 영상 · 촬영", image: "photo-1485846234645-a62644f84728" },
    { title: "오늘의 장면", type: "다큐멘터리 · 편집", image: "photo-1492619375914-88005aa9e8fb" }
  ],
  11: [
    { title: "Morrow — 더 나은 하루", type: "웹 프론트엔드", image: "photo-1460925895917-afdab827c52f" },
    { title: "동네수집", type: "접근성 · 인터랙션", image: "photo-1559028012-481c04fa702d" },
    { title: "Open Archive", type: "React · 디자인 시스템", image: "photo-1518770660439-4636190af475" }
  ],
  12: [
    { title: "느린 계절", type: "싱글 · 작사/작곡", image: "photo-1516280440614-37939bbacd81" },
    { title: "그때의 우리", type: "드라마 OST · 보컬", image: "photo-1511379938547-c1f69419868d" },
    { title: "작은 편지", type: "브랜드 사운드트랙", image: "photo-1470225620780-dba8ba36b745" }
  ],
  13: [
    { title: "오후의 식탁", type: "브랜드 아이덴티티", image: "photo-1558655146-d09347e92766" },
    { title: "Slow Sunday", type: "패키지 · 아트디렉션", image: "photo-1544816155-12df9643f363" },
    { title: "Morrow Studio", type: "디지털 브랜딩", image: "photo-1557683316-973673baf926" }
  ],
  14: [
    { title: "우리가 머무는 곳", type: "브랜드 필름", image: "photo-1492619375914-88005aa9e8fb" },
    { title: "Room to Grow", type: "캠페인 영상 · 촬영", image: "photo-1485846234645-a62644f84728" },
    { title: "오늘의 장면", type: "사진 · 에디토리얼", image: "photo-1470252649378-9c29740c9fa8" }
  ],
  15: [
    { title: "Moa — 작은 팀을 위한 도구", type: "MVP · 웹앱", image: "photo-1460925895917-afdab827c52f" },
    { title: "Local Table", type: "커뮤니티 플랫폼", image: "photo-1559028012-481c04fa702d" },
    { title: "Open Archive", type: "React · 프로덕트", image: "photo-1518770660439-4636190af475" }
  ],
  17: [
    { title: "Morrow — 브랜드의 새로운 시작", type: "브랜드 전략 · 아이덴티티", image: "photo-1558655146-d09347e92766" },
    { title: "Moa — 작은 팀을 위한 도구", type: "프로덕트 디자인 · 웹 개발", image: "photo-1460925895917-afdab827c52f" },
    { title: "매일의 온도", type: "브랜드 콘텐츠 · 모션", image: "photo-1455390582262-044cdead277a" }
  ]
};

function renderProfilePage(profile) {
  const projects = profileProjects[profile.id] || [];
  const isTeam = profile.type === "team";
  const memberTeams = isTeam ? [] : profiles.filter((team) => team.type === "team" &&
    (team.members || []).some((member) => member.profileId === profile.id || (!member.profileId && member.name === profile.name)));
  document.querySelector("#profilePage").innerHTML = `
    ${returnToMatches
      ? '<button class="profile-back-link" type="button" data-profile-back><span>←</span> 추천 프로필로 돌아가기</button>'
      : '<a class="profile-back-link" href="#discover"><span>←</span> 사람 찾기로 돌아가기</a>'}
    <section class="profile-hero">
      <div class="profile-hero-image"><img src="${imageUrl(profile.image, 900)}" alt="${escapeHtml(profile.name)} 프로필 사진" /><span class="availability availability-${getAvailabilityClass(profile.availability)}">${normalizeAvailability(profile.availability)}</span></div>
      <div class="profile-hero-content">
        <div class="eyebrow section-eyebrow">${isTeam ? `TEAM PROFILE · ${profile.members.length} MEMBERS${profile.recruiting ? '<span class="recruitment-status">팀원 모집 중</span>' : ""}` : `${escapeHtml(profile.categoryName)} · ${escapeHtml(profile.location)}`}</div>
        <h1>${escapeHtml(profile.name)}<span class="profile-verified" aria-label="인증된 프로필">✓</span></h1>
        <p class="profile-hero-role">${escapeHtml(profile.role)}</p>
        <p class="profile-hero-bio">${escapeHtml(profile.bio)}</p>
        <div class="profile-social-proof"><div class="profile-rating">★ <strong>${escapeHtml(profile.rating)}</strong><span>(${profile.reviews}개 리뷰)</span></div><button class="profile-interest-toggle ${interestedProfileIds.has(profile.id) ? "saved" : ""}" type="button" data-profile-interest="${profile.id}" aria-pressed="${interestedProfileIds.has(profile.id)}">${interestedProfileIds.has(profile.id) ? "♥" : "♡"} 관심 <strong>${getProfileInterestCount(profile)}</strong></button></div>
        <div class="profile-hero-tags">${profile.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
        <div class="profile-hero-actions">
          <button class="button button-primary" data-profile-contact="${profile.id}">${isTeam ? "팀에 문의하기" : "프로필 문의하기"} <span>↗</span></button>
          ${returnToMatches
            ? `<button class="button button-dark" data-select-profile-for-request="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태라 선택할 수 없습니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : isTeam ? "이 팀을 의뢰 대상으로 선택" : "이 사람을 의뢰 대상으로 선택"} ${isRequestUnavailable(profile) ? "" : "<span>↗</span>"}</button>`
            : `<button class="button button-dark" data-profile-request="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태입니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : isTeam ? "팀에 의뢰하기" : "이 사람에게 의뢰하기"} ${isRequestUnavailable(profile) ? "" : "<span>↗</span>"}</button>`}
        </div>
      </div>
    </section>
    ${isTeam && profile.recruiting ? `
      <section class="team-recruitment-section">
        <div class="team-recruitment-heading"><div class="team-recruitment-title"><span class="recruiting-card-badge">팀원 모집 중</span><h2>이런 팀원을 찾고 있어요</h2></div><button class="button button-primary team-application-button" type="button" data-team-apply="${profile.id}">지원 요청 <span>↗</span></button></div>
        ${normalizeRecruitmentRoles(profile.recruitmentRoles).length
          ? `<div class="team-recruitment-roles">${normalizeRecruitmentRoles(profile.recruitmentRoles).map((role, index) => recruitmentRoleButton(role, index, profile.id)).join("")}</div>`
          : '<p class="team-recruitment-empty">모집 분야와 조건이 아직 등록되지 않았어요.</p>'}
      </section>
    ` : ""}
    ${isTeam ? `
      <section class="team-members-section">
        <div class="profile-section-heading"><div><div class="eyebrow section-eyebrow">MEET THE TEAM</div><h2>함께 만드는 사람들</h2></div><span class="portfolio-count">${profile.members.length} MEMBERS</span></div>
        <div class="team-members-grid">${profile.members.slice(0, 6).map((member) => {
          const memberProfile = profiles.find((item) => item.type !== "team" && (item.id === member.profileId || item.name === member.name));
          const memberCard = `
            <img src="${imageUrl(member.image || profile.image, 180)}" alt="${escapeHtml(member.name)} 프로필 사진" loading="lazy" />
            <div class="team-member-info"><h3>${escapeHtml(member.name)}</h3><p>${escapeHtml(member.role)}</p><span>${memberProfile ? "개인 프로필 보기 ↗" : "개인 프로필 등록 후 보기"}</span></div>
          `;
          return memberProfile
            ? `<a class="team-member-card" href="#profile/${memberProfile.id}" aria-label="${escapeHtml(member.name)} 개인 프로필 확인">${memberCard}</a>`
            : `<button class="team-member-card team-member-unavailable" type="button" data-register-member-profile="${profile.id}" data-member-name="${escapeHtml(member.name)}" data-member-role="${escapeHtml(member.role)}" aria-label="${escapeHtml(member.name)} 개인 프로필 등록">${memberCard}</button>`;
        }).join("")}</div>
        ${profile.members.length > 6 ? `<button class="button button-outline team-members-more" type="button" data-view-all-team-members="${profile.id}">팀원 전체 보기 (${profile.members.length}) <span>↗</span></button>` : ""}
      </section>
    ` : ""}
    ${memberTeams.length ? `
      <section class="team-members-section individual-teams-section">
        <div class="profile-section-heading"><div><div class="eyebrow section-eyebrow">MY TEAMS</div><h2>함께하고 있는 팀</h2></div><span class="portfolio-count">${memberTeams.length} TEAMS</span></div>
        <div class="team-members-grid">${memberTeams.map((team) => `
          <a class="team-member-card" href="#profile/${team.id}" aria-label="${escapeHtml(team.name)} 팀 프로필 확인">
            <img src="${imageUrl(team.image, 180)}" alt="${escapeHtml(team.name)} 팀 프로필 사진" loading="lazy" />
            <div class="team-member-info"><h3>${escapeHtml(team.name)}</h3><p>${escapeHtml(team.role)}</p><span>팀 프로필 보기 ↗</span></div>
          </a>
        `).join("")}</div>
      </section>
    ` : ""}
    <section class="profile-content-grid">
      <div class="profile-main-column">
        <div class="profile-section-heading"><div><div class="eyebrow section-eyebrow">SELECTED WORK</div><h2>${escapeHtml(profile.name)}님의 작업</h2></div><span class="portfolio-count">${projects.length} WORKS</span></div>
        <div class="portfolio-grid">${projects.map((project) => `
          <article class="portfolio-card">
            <img src="${imageUrl(project.image, 720)}" alt="${escapeHtml(project.title)} 작업 이미지" loading="lazy" />
            <div class="portfolio-card-info"><span>${escapeHtml(project.type)}</span><h3>${escapeHtml(project.title)}</h3></div>
          </article>
        `).join("")}</div>
        <section class="profile-about">
          <div class="eyebrow section-eyebrow">A LITTLE ABOUT ME</div>
          <h2>${isTeam ? `${escapeHtml(profile.name)}을 소개합니다.` : `안녕하세요, ${escapeHtml(profile.name)}입니다.`}</h2>
          <p>${escapeHtml(profile.bio)} ${isTeam ? "서로 다른 전문성을 가진 팀원들이 하나의 목표를 향해 함께 고민하고 만듭니다." : "좋은 질문에서 좋은 결과물이 시작된다고 믿어요. 브랜드와 사람의 이야기를 듣고, 각 의뢰에 꼭 맞는 방식으로 함께합니다."}</p>
        </section>
      </div>
      <aside class="profile-sidebar">
        <div class="profile-service-card">
            <span class="service-status service-status-${getAvailabilityClass(profile.availability)}"><span></span>${normalizeAvailability(profile.availability)}</span>
          <h3>${isTeam ? "팀에 의뢰하기" : "이 사람에게 의뢰하기"}</h3>
          <p>일정과 필요한 작업을 알려주시면 확인 후 답변드릴게요.</p>
          <div class="service-price">의뢰 비용 <strong>${escapeHtml(profile.price)}</strong></div>
          ${returnToMatches
            ? `<button class="button button-dark" data-select-profile-for-request="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태라 선택할 수 없습니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : '의뢰 대상으로 선택 <span>↗</span>'}</button>`
            : `<button class="button button-dark" data-profile-request="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태입니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : isTeam ? "이 팀에 의뢰하기" : "이 사람에게 의뢰하기"} ${isRequestUnavailable(profile) ? "" : "<span>↗</span>"}</button>`}
        </div>
        <div class="profile-skills-card"><div class="eyebrow section-eyebrow">WHAT I DO</div><h3>분야와 기술</h3><div class="profile-skill-list">${profile.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div><div class="profile-skill-category">${escapeHtml(profile.categoryName)}<span>⌖ ${escapeHtml(profile.location)}</span></div></div>
      </aside>
    </section>
  `;
}

function openTeamMembersModal(teamId) {
  const team = profiles.find((item) => item.id === teamId && item.type === "team");
  if (!team) {
    showToast("팀 정보를 찾지 못했어요. 새로고침 후 다시 시도해주세요.");
    return;
  }
  const members = team.members.map((member) => {
    const memberProfile = profiles.find((item) => item.type !== "team" &&
      (item.id === member.profileId || item.name === member.name));
    const card = `
      <img src="${imageUrl(member.image || team.image, 180)}" alt="${escapeHtml(member.name)} 프로필 사진" loading="lazy" />
      <div class="team-member-info"><h3>${escapeHtml(member.name)}</h3><p>${escapeHtml(member.role)}</p><span>${memberProfile ? "개인 프로필 보기 ↗" : "개인 프로필 등록 후 보기"}</span></div>
    `;
    return memberProfile
      ? `<button class="team-member-card team-member-modal-button" type="button" data-team-member-profile="${memberProfile.id}" aria-label="${escapeHtml(member.name)} 개인 프로필 확인">${card}</button>`
      : `<button class="team-member-card team-member-unavailable" type="button" data-register-member-profile="${team.id}" data-member-name="${escapeHtml(member.name)}" data-member-role="${escapeHtml(member.role)}" aria-label="${escapeHtml(member.name)} 개인 프로필 등록">${card}</button>`;
  }).join("");
  openModal(`
    <div class="team-members-modal">
      <div class="eyebrow section-eyebrow">${escapeHtml(team.name)} · TEAM</div>
      <h2 id="modalTitle">팀원 전체 보기</h2>
      <p class="modal-intro">${team.members.length}명의 팀원과 각자의 역할을 확인할 수 있어요.</p>
      <div class="team-members-modal-list">${members}</div>
    </div>
  `);
}

function renderRequestForm() {
  const page = document.querySelector("#requestPage");
  const selectedRecipient = profiles.find((item) => item.id === preselectedRequestProfileId);
  const directRequest = Boolean(selectedRecipient);
  page.innerHTML = `
    <button class="profile-back-link" type="button" data-request-home><span>←</span> 사람 찾기로 돌아가기</button>
    <div class="request-page-heading">
      <div class="eyebrow section-eyebrow">TELL US WHAT YOU NEED</div>
      <h1>어떤 의뢰를<br /><span>요청</span>하시나요?</h1>
      <p>${directRequest ? `${escapeHtml(selectedRecipient.name)}에게 보낼 의뢰 내용을 작성해주세요.` : "의뢰 유형과 필요한 내용을 적으면 잘 맞는 사람이나 팀을 추천해드려요."}</p>
    </div>
    <form class="project-request-form" id="projectRequestPageForm">
      <div class="request-form-main">
        ${selectedRecipient ? `<div class="request-summary-card selected-recipient-card"><span>의뢰 대상</span><strong>${escapeHtml(selectedRecipient.name)}</strong><p>${escapeHtml(selectedRecipient.role)} · ${selectedRecipient.type === "team" ? `팀 프로필 · ${selectedRecipient.members.length}명` : "개인 프로필"}</p><a href="#profile/${selectedRecipient.id}">프로필 다시 확인 ↗</a>${selectedRecipient.availability.includes("작업 중") ? '<div class="busy-warning"><span>!</span><p><strong>현재 작업 중인 프로필입니다.</strong><br />진행 중인 작업이 있어 의뢰 요청을 늦게 확인할 수 있습니다.</p></div>' : ""}</div>` : ""}
        <section class="request-form-section">
          <div class="request-form-section-title"><span>01</span><div><h2>의뢰 내용</h2><p>원하는 도움의 종류와 내용을 알려주세요.</p></div></div>
          <label class="form-field">의뢰 유형 <span class="required-mark">*</span><select name="requestType" required><option value="">유형을 선택해주세요</option><option value="project">프로젝트 의뢰</option><option value="personal">개인 작업 의뢰</option><option value="collaboration">협업 제안</option><option value="other">기타 의뢰</option></select></label>
          <label class="form-field">의뢰 제목 <span class="required-mark">*</span><input name="subject" required maxlength="100" placeholder="예: 브랜드 로고 디자인을 의뢰하고 싶어요" /></label>
          <label class="form-field">필요한 분야 <span class="required-mark">*</span><select name="category" required><option value="">분야를 선택해주세요</option><option value="design">디자인</option><option value="photo">사진 · 영상</option><option value="writing">글 · 콘텐츠</option><option value="development">개발 · 기술</option><option value="music">음악 · 사운드</option><option value="all">아직 모르겠어요 · 전체 분야</option></select></label>
          <label class="form-field">상세 설명 <span class="required-mark">*</span><textarea name="message" required maxlength="3000" rows="7" placeholder="필요한 일, 원하는 결과와 조건을 자세히 적어주세요."></textarea><span class="field-hint">${directRequest ? "작성한 의뢰는 선택한 프로필에 바로 요청됩니다." : "내용과 분야에 맞는 개인 또는 팀 프로필을 추천해드려요."}</span></label>
          <label class="form-field">원하는 결과물 또는 담당 업무<textarea name="deliverables" maxlength="1200" rows="3" placeholder="예: 브랜드 전략, 로고 디자인, 반응형 웹사이트"></textarea></label>
        </section>

        <section class="request-form-section">
          <div class="request-form-section-title"><span>02</span><div><h2>참고 자료</h2><p>이미지나 문서를 첨부하면 의뢰 내용을 더 정확히 전달할 수 있어요.</p></div></div>
          <label class="attachment-dropzone" for="projectFiles">
            <span class="attachment-icon">↥</span><strong>자료를 끌어오거나 눌러서 첨부하세요</strong>
            <span>이미지, PDF, 문서 파일 · 파일당 최대 10MB, 최대 5개</span>
            <input id="projectFiles" name="files" type="file" accept="image/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt" multiple />
          </label>
          <div class="attachment-list" id="attachmentList"></div>
          <label class="form-field">참고 링크<input name="referenceUrl" type="url" placeholder="https://" /></label>
        </section>

        <section class="request-form-section">
          <div class="request-form-section-title"><span>03</span><div><h2>일정과 예산</h2><p>현재 생각하고 있는 범위를 선택해주세요.</p></div></div>
          <div class="request-form-two-column">
            <label class="form-field">예산 범위 <span class="required-mark">*</span><select name="budget" required><option value="">예산을 선택해주세요</option><option>30만원 미만</option><option>30~100만원</option><option>100~300만원</option><option>300만원 이상</option><option>협의 가능</option></select></label>
            <label class="form-field">희망 완료일<input name="deadline" type="date" /></label>
          </div>
        </section>
      </div>
      <aside class="request-form-aside">
        <div class="request-aside-card">
          <span class="request-aside-icon">✳</span><h2>요청 전에 확인해주세요</h2>
          <ul>${directRequest ? "<li>작성한 의뢰는 선택한 프로필에 바로 요청됩니다.</li><li>첨부 자료와 예산, 희망 일정을 함께 전달할 수 있어요.</li>" : "<li>프로젝트, 개인 작업, 협업 등 의뢰 유형을 선택할 수 있어요.</li><li>요청 내용과 키워드에 맞는 개인과 팀 프로필을 추천해드려요.</li><li>추천 프로필을 확인하고 의뢰할 대상을 선택할 수 있어요.</li>"}</ul>
        </div>
        <div class="request-inbox-note"><strong>답변은 사이트 안에서 확인해요</strong><span>의뢰에 대한 답변과 대화는 메시지 보관함에 저장됩니다.</span><a href="#inbox">메시지 보관함 열기 ↗</a></div>
        <button class="button button-primary request-submit-button" type="submit">${directRequest ? `${escapeHtml(selectedRecipient.name)}에게 의뢰 바로 보내기` : "의뢰 내용으로 프로필 추천받기"} <span>↗</span></button>
        <p class="request-privacy-note">${directRequest ? "요청은 메시지 보관함에 저장됩니다. 현재 시제품은 같은 브라우저에만 저장하며 상대방에게 실제 전송하지 않습니다." : "다음 화면에서 추천 프로필을 비교한 뒤 의뢰할 대상을 선택합니다."}</p>
      </aside>
    </form>
  `;
  if (projectRequestDraft) {
    const form = page.querySelector("#projectRequestPageForm");
    ["requestType", "subject", "category", "message", "deliverables", "referenceUrl", "budget", "deadline"].forEach((name) => {
      if (form.elements[name]) form.elements[name].value = projectRequestDraft[name] || "";
    });
  }
  renderRequestAttachments();
}

function renderInquiryPage(profile, sent = false) {
  const page = document.querySelector("#requestPage");
  if (sent) {
    page.innerHTML = `
      <div class="request-sent-state"><span class="request-sent-icon">✓</span><div class="eyebrow section-eyebrow">INQUIRY SAVED</div><h1>문의 내용을 보관함에 저장했어요.</h1><p><strong>${escapeHtml(profile.name)}</strong> 프로필에 보낼 문의를 메시지 보관함에 저장했습니다.</p><p class="request-privacy-note">사이트 내 보관함에서 답변을 확인하는 흐름입니다. 현재 시제품은 같은 브라우저에 문의 내역만 저장하며, 실제 대화 전송은 서버 연동 후 이용할 수 있습니다.</p><a class="button button-dark" href="#inbox">메시지 보관함 확인 <span>↗</span></a><a class="button button-outline" href="#profile/${profile.id}">프로필로 돌아가기</a></div>
    `;
    return;
  }
  page.innerHTML = `
    <a class="profile-back-link" href="#profile/${profile.id}"><span>←</span> ${escapeHtml(profile.name)} 프로필로 돌아가기</a>
    <div class="request-page-heading">
      <div class="eyebrow section-eyebrow">CONTACT THIS PROFILE</div>
      <h1>${escapeHtml(profile.name)}에게<br /><span>문의</span>하기</h1>
      <p>궁금한 점이나 협업 제안을 남겨주세요. 문의는 의뢰 요청과 별도로 전달됩니다.</p>
    </div>
    <form class="project-request-form inquiry-page-form" id="inquiryPageForm" data-profile-id="${profile.id}">
      <div class="request-form-main">
        <section class="request-form-section">
          <div class="request-form-section-title"><span>01</span><div><h2>문의 내용</h2><p>의뢰 신청이 아닌 질문이나 제안을 작성해주세요.</p></div></div>
          <label class="form-field">문의 제목 <span class="required-mark">*</span><input name="subject" required maxlength="100" placeholder="예: 작업 가능 일정이 궁금해요" /></label>
          <label class="form-field">메시지 <span class="required-mark">*</span><textarea name="message" required maxlength="2000" rows="7" placeholder="궁금한 점이나 전하고 싶은 내용을 적어주세요."></textarea></label>
        </section>
      </div>
      <aside class="request-form-aside">
        <div class="request-inbox-note"><strong>답변은 사이트 안에서 확인해요</strong><span>문의에 대한 답변과 대화는 메시지 보관함에 저장됩니다.</span><a href="#inbox">메시지 보관함 열기 ↗</a></div>
        <button class="button button-primary request-submit-button" type="submit">문의 보내기 <span>↗</span></button>
        <p class="request-privacy-note">현재 시제품은 같은 브라우저에 문의 내역만 저장하며, 실제 대화 전송은 서버 연동 후 이용할 수 있습니다.</p>
      </aside>
    </form>
  `;
}

function renderRequestAttachments() {
  const list = document.querySelector("#attachmentList");
  if (!list) return;
  list.innerHTML = projectAttachments.map((attachment, index) => `
    <div class="attachment-item">
      ${attachment.type.startsWith("image/") && attachment.url ? `<img src="${attachment.url}" alt="" />` : '<span class="attachment-file-icon">▤</span>'}
      <span class="attachment-name">${escapeHtml(attachment.name)}</span><span class="attachment-size">${(attachment.size / 1024 / 1024).toFixed(1)} MB</span>
      <button type="button" data-remove-attachment="${index}" aria-label="${escapeHtml(attachment.name)} 삭제">×</button>
    </div>
  `).join("");
}

function handleProjectFiles(files) {
  for (const file of files) {
    if (projectAttachments.length >= 5) {
      showToast("첨부 자료는 최대 5개까지 추가할 수 있어요.");
      break;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast(`${file.name}: 파일당 최대 용량은 10MB예요.`);
      continue;
    }
    if (projectAttachments.some((attachment) => attachment.name === file.name && attachment.size === file.size)) continue;
    projectAttachments.push({
      file,
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      url: file.type.startsWith("image/") ? URL.createObjectURL(file) : ""
    });
  }
  renderRequestAttachments();
}

function renderRequestMatches() {
  const page = document.querySelector("#requestPage");
  const matches = projectRequestDraft ? findMatchingProfiles(projectRequestDraft) : [];
  page.innerHTML = `
    <button class="profile-back-link" type="button" data-edit-request><span>←</span> 의뢰 내용 수정하기</button>
    <div class="request-page-heading results-heading">
      <div class="eyebrow section-eyebrow">YOUR REQUEST, YOUR PEOPLE</div>
      <h1>의뢰에 맞는<br /><span>프로필</span>을 골라보세요.</h1>
      <p>개인과 팀 프로필을 비교하고, 의뢰할 대상을 직접 선택할 수 있어요.</p>
    </div>
    <div class="request-summary-card"><span>작성한 의뢰 · ${escapeHtml(requestTypeNames[projectRequestDraft?.requestType] || "일반 의뢰")}</span><strong>${escapeHtml(projectRequestDraft?.subject || "")}</strong><p>${escapeHtml(projectRequestDraft?.message || "")}</p><div>${escapeHtml(requestCategoryNames[projectRequestDraft?.category] || "전체 분야")} · ${escapeHtml(projectRequestDraft?.budget || "")}${projectRequestDraft?.attachments?.length ? ` · 첨부 자료 ${projectRequestDraft.attachments.length}개` : ""}</div></div>
    ${matches.length ? `<div class="request-matches-heading"><h2>선택할 프로필 <span>${matches.length}</span></h2><p>원하는 사람이나 팀을 골라 의뢰를 진행하세요.</p></div><div class="request-result-grid">${matches.map(({ profile, matchedKeywords, categoryMatches }) => `
      <article class="request-result-card">
        <div class="request-result-photo"><img src="${imageUrl(profile.image, 520)}" alt="${escapeHtml(profile.name)} 프로필 사진" /><span class="profile-kind-label">${profile.type === "team" ? `TEAM · ${profile.members.length}명` : "개인 프로필"}</span><span class="availability availability-${getAvailabilityClass(profile.availability)}">${normalizeAvailability(profile.availability)}</span></div>
        <div class="request-result-body">
          <div class="request-result-title"><div><h3>${escapeHtml(profile.name)}</h3><span>${escapeHtml(profile.role)}</span></div><span class="request-result-rating">★ ${escapeHtml(profile.rating)}</span></div>
          <p>${escapeHtml(profile.bio)}</p>
          <div class="profile-hero-tags">${profile.tags.slice(0, 4).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
          <span class="match-score">${matchedKeywords.length ? `일치 키워드: ${matchedKeywords.slice(0, 3).map(escapeHtml).join(", ")}` : `${escapeHtml(profile.categoryName)} 분야 일치`}${categoryMatches ? " · 요청 분야 일치" : ""}</span>
          ${profile.availability.includes("작업 중") ? '<div class="busy-inline-note">현재 작업 중인 프로필이에요. 요청을 확인하고 답변하는 데 평소보다 시간이 더 걸릴 수 있습니다.</div>' : ""}
          <div class="request-result-actions">
            <button type="button" class="button button-outline" data-view-recipient="${profile.id}">프로필 확인</button>
            <button type="button" class="button button-primary" data-apply-to-profile="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태입니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : '이 프로필에게 의뢰하기 <span>↗</span>'}</button>
          </div>
        </div>
      </article>
    `).join("")}</div>` : `<div class="match-empty request-no-match"><strong>조건에 맞는 프로필을 찾지 못했어요</strong><p>분야나 설명에 다른 키워드를 추가해 다시 찾아보세요. 팀 프로필도 분야와 키워드로 함께 검색됩니다.</p><button class="button button-outline" type="button" data-edit-request>의뢰 내용 수정하기</button></div>`}
  `;
}

function renderRequestConfirmation(profile) {
  const page = document.querySelector("#requestPage");
  const isTeam = profile.type === "team";
  const isBusy = profile.availability.includes("작업 중");
  page.innerHTML = `
    <button class="profile-back-link" type="button" data-confirm-back><span>←</span> 프로필 선택으로 돌아가기</button>
    <div class="request-page-heading confirm-heading"><div class="eyebrow section-eyebrow">REVIEW YOUR REQUEST</div><h1>의뢰 내용을 확인해요.</h1><p>${escapeHtml(profile.name)} ${isTeam ? "팀" : "님"}에게 보낼 의뢰 내용입니다.</p></div>
    <div class="request-confirm-layout">
      <section class="request-confirm-card">
        <div class="request-recipient-row"><img src="${imageUrl(profile.image, 220)}" alt="${escapeHtml(profile.name)} 프로필 사진" /><div><span class="profile-kind-label">${isTeam ? `TEAM · ${profile.members.length}명` : "개인 프로필"}</span><h2>${escapeHtml(profile.name)}</h2><p>${escapeHtml(profile.role)}</p></div><button class="button button-outline" type="button" data-view-profile-from-confirm="${profile.id}">프로필 확인</button></div>
        ${isBusy ? '<div class="busy-warning"><span>!</span><p><strong>현재 작업 중인 프로필입니다.</strong><br />진행 중인 작업이 있어 의뢰 요청을 늦게 확인할 수 있습니다. 일정과 회신까지 여유를 두고 기다려주세요.</p></div>' : ""}
        <div class="request-review">
          <span>의뢰 유형</span><strong>${escapeHtml(requestTypeNames[projectRequestDraft?.requestType] || "일반 의뢰")}</strong>
          <span>의뢰 제목</span><strong>${escapeHtml(projectRequestDraft?.subject || "")}</strong>
          <span>필요한 분야</span><strong>${escapeHtml(requestCategoryNames[projectRequestDraft?.category] || "전체 분야")}</strong>
          <span>상세 설명</span><strong>${escapeHtml(projectRequestDraft?.message || "")}</strong>
          ${projectRequestDraft?.deliverables ? `<span>원하는 결과물</span><strong>${escapeHtml(projectRequestDraft.deliverables)}</strong>` : ""}
          <span>예산 · 희망 완료일</span><strong>${escapeHtml(projectRequestDraft?.budget || "")} · ${escapeHtml(projectRequestDraft?.deadline || "일정 협의")}</strong>
          ${projectRequestDraft?.referenceUrl ? `<span>참고 링크</span><strong>${escapeHtml(projectRequestDraft.referenceUrl)}</strong>` : ""}
          <span>첨부 자료</span><strong>${projectRequestDraft?.attachments?.length ? projectRequestDraft.attachments.map((file) => escapeHtml(file.name)).join("\n") : "첨부 자료 없음"}</strong>
        </div>
        <button type="button" class="button button-primary request-confirm-submit" data-send-page-request="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태입니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : `이 ${isTeam ? "팀에" : "프로필에"} 의뢰 요청 보내기 <span>↗</span>`}</button>
        <p class="request-privacy-note">답변은 사이트 내 메시지 보관함에서 이어집니다. 현재 시제품은 같은 브라우저에 의뢰 내역만 저장하며, 실제 대화 전송은 서버 연동 후 이용할 수 있습니다.</p>
      </section>
    </div>
  `;
}

function renderRequestSent(profile) {
  const page = document.querySelector("#requestPage");
  page.innerHTML = `
    <div class="request-sent-state"><span class="request-sent-icon">✓</span><div class="eyebrow section-eyebrow">REQUEST SAVED</div><h1>의뢰 요청을 보관함에 저장했어요.</h1><p><strong>${escapeHtml(profile.name)}</strong> 프로필을 대상으로 요청을 메시지 보관함에 저장했습니다.</p><p class="request-privacy-note">답변은 사이트 내 메시지 보관함에서 확인하는 흐름입니다. 현재 시제품은 같은 브라우저에 의뢰 내역만 저장하며, 실제 대화 전송은 서버 연동 후 이용할 수 있습니다.</p><a class="button button-dark" href="#inbox">메시지 보관함 확인 <span>↗</span></a><a class="button button-outline" href="#discover">사람 찾기로 돌아가기</a></div>
  `;
}

function renderMessageInbox() {
  const page = document.querySelector("#inboxPage");
  let requests;
  try {
    requests = JSON.parse(localStorage.getItem("profileHubRequests") || "[]");
    if (!Array.isArray(requests)) throw new TypeError("Saved request list is not an array");
  } catch (error) {
    console.error("Could not load the message inbox.", error);
    page.innerHTML = `
      <div class="request-page-heading"><div class="eyebrow section-eyebrow">MESSAGES & INQUIRIES</div><h1>메시지 보관함</h1></div>
      <div class="match-empty"><strong>보관함을 불러오지 못했어요</strong><p>브라우저 저장 공간을 확인한 뒤 다시 시도해주세요.</p><button class="button button-outline" type="button" data-reload-inbox>다시 불러오기</button></div>
    `;
    showToast("메시지 보관함을 불러오지 못했어요. 브라우저 저장 공간을 확인해주세요.");
    return;
  }
  const inboxNeedsUpdate = requests.some((request) => request && typeof request === "object" &&
    (request.isRead !== true || Object.prototype.hasOwnProperty.call(request, "email")));
  if (inboxNeedsUpdate) {
    const readRequests = requests.map((request) => {
      if (!request || typeof request !== "object" || Array.isArray(request)) return request;
      const { email, ...savedRequest } = request;
      return { ...savedRequest, isRead: true };
    });
    try {
      localStorage.setItem("profileHubRequests", JSON.stringify(readRequests));
      requests = readRequests;
    } catch (error) {
      console.error("Could not mark inbox messages as read or remove legacy reply-email data.", error);
      showToast("보관함을 읽음 상태로 저장하지 못했어요. 브라우저 저장 공간을 확인해주세요.");
    }
  }
  updateArchiveBadge();
  const sortedRequests = requests.filter((request) => request && typeof request === "object")
    .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  page.innerHTML = `
    <button class="profile-back-link" type="button" data-inbox-back><span>←</span> 사람 찾기로 돌아가기</button>
    <div class="request-page-heading">
      <div class="eyebrow section-eyebrow">MESSAGES & INQUIRIES</div>
      <h1>메시지<br /><span>보관함</span></h1>
      <p>보낸 문의와 의뢰를 확인하고, 답변도 사이트 안에서 이어서 받는 공간입니다.</p>
    </div>
    <div class="inbox-prototype-note"><strong>사이트 내 메시지로 답변받아요.</strong><span>현재 시제품은 같은 브라우저에 내역만 저장합니다. 실제 상대방과의 대화 및 답변은 서버 연결 후 제공됩니다.</span></div>
    ${sortedRequests.length ? `<div class="inbox-list">${sortedRequests.map((request) => {
      const kind = request.kind === "inquiry" ? "문의" : request.kind === "team-application" ? "팀 지원" : "의뢰";
      const status = request.status === "replied" ? "답변 도착" : request.status === "closed" ? "종료" : "답변 대기 중";
      const createdAt = request.createdAt && !Number.isNaN(Date.parse(request.createdAt))
        ? new Date(request.createdAt).toLocaleDateString("ko-KR")
        : "날짜 정보 없음";
      return `<article class="inbox-item"><div class="inbox-item-heading"><span class="inbox-kind">${kind}</span><span class="inbox-status">${status}</span></div><h2>${escapeHtml(request.subject || "제목 없는 메시지")}</h2><p class="inbox-recipient">받는 프로필 · ${escapeHtml(request.profileName || "프로필 정보 없음")}</p><p class="inbox-message">${escapeHtml(request.message || "")}</p><div class="inbox-item-footer"><span>${createdAt}</span><span>${request.reply ? "답변이 도착했어요." : "답변을 기다리고 있어요."}</span></div></article>`;
    }).join("")}</div>` : `<div class="match-empty inbox-empty"><strong>아직 보관된 메시지가 없어요</strong><p>프로필에 문의하거나 의뢰를 보내면 이곳에서 내역을 확인할 수 있어요.</p><a class="button button-outline" href="#discover">사람 찾기</a></div>`}
  `;
}

function restoreRequestDraft() {
  if (projectRequestDraft) return true;
  try {
    const savedDraft = JSON.parse(localStorage.getItem("profileHubCurrentDraft") || "null");
    if (!savedDraft || typeof savedDraft.subject !== "string" || typeof savedDraft.message !== "string") return false;
    if (Object.prototype.hasOwnProperty.call(savedDraft, "email")) {
      delete savedDraft.email;
      try {
        localStorage.setItem("profileHubCurrentDraft", JSON.stringify(savedDraft));
      } catch (error) {
        console.error("Could not remove legacy reply-email data from the saved request draft.", error);
        showToast("기존 회신 이메일 정보를 초안에서 정리하지 못했어요.");
      }
    }
    projectRequestDraft = savedDraft;
    return true;
  } catch (error) {
    console.error("Could not restore the saved request.", error);
    showToast("저장된 의뢰 내용을 불러오지 못했어요. 새 의뢰를 작성해주세요.");
    return false;
  }
}

function renderRoute() {
  const requestRoute = window.location.hash.match(/^#request(?:\/(matches|confirm\/(\d+)|sent\/(\d+)))?$/);
  const inquiryRoute = window.location.hash.match(/^#inquiry\/(\d+)(\/sent)?$/);
  const match = window.location.hash.match(/^#profile\/(\d+)$/);
  const profile = match ? profiles.find((item) => item.id === Number(match[1])) : null;
  const homeContent = document.querySelector("#homeContent");
  const profilePage = document.querySelector("#profilePage");
  const requestPage = document.querySelector("#requestPage");
  const inboxPage = document.querySelector("#inboxPage");
  if (inquiryRoute) {
    const recipient = profiles.find((item) => item.id === Number(inquiryRoute[1]));
    if (!recipient) {
      window.location.hash = "discover";
      return;
    }
    homeContent.hidden = true;
    profilePage.hidden = true;
    inboxPage.hidden = true;
    requestPage.hidden = false;
    document.body.classList.remove("profile-view");
    renderInquiryPage(recipient, Boolean(inquiryRoute[2]));
    document.title = inquiryRoute[2] ? "문의 완료 | PROFILE.HUB" : `${recipient.name}에게 문의 | PROFILE.HUB`;
    window.scrollTo(0, 0);
    return;
  }
  if (requestRoute) {
    homeContent.hidden = true;
    profilePage.hidden = true;
    inboxPage.hidden = true;
    requestPage.hidden = false;
    document.body.classList.remove("profile-view");
    const requestMode = requestRoute[1] || "form";
    if ((requestMode === "matches" || requestMode.startsWith("confirm/")) && !restoreRequestDraft()) {
      window.location.hash = "request";
      return;
    }
    if (requestMode === "form") {
      renderRequestForm();
      document.title = "의뢰 작성 | PROFILE.HUB";
    } else if (requestMode === "matches") {
      renderRequestMatches();
      returnToMatches = false;
      document.title = "추천 프로필 | PROFILE.HUB";
    } else if (requestMode.startsWith("confirm/")) {
      const recipient = profiles.find((item) => item.id === Number(requestRoute[2]));
      if (!recipient || !projectRequestDraft || isRequestUnavailable(recipient)) {
        if (recipient && isRequestUnavailable(recipient)) showToast("이 프로필은 현재 의뢰를 받을 수 없어요. 다른 프로필을 선택해주세요.");
        window.location.hash = projectRequestDraft ? "request/matches" : "request";
        return;
      }
      renderRequestConfirmation(recipient);
      document.title = `의뢰 요청 확인 | PROFILE.HUB`;
    } else {
      const recipient = profiles.find((item) => item.id === Number(requestRoute[3]));
      if (!recipient) {
        window.location.hash = "discover";
        return;
      }
      renderRequestSent(recipient);
      document.title = "의뢰 요청 완료 | PROFILE.HUB";
    }
    window.scrollTo(0, 0);
    return;
  }
  if (window.location.hash === "#inbox") {
    homeContent.hidden = true;
    profilePage.hidden = true;
    requestPage.hidden = true;
    inboxPage.hidden = false;
    document.body.classList.remove("profile-view");
    renderMessageInbox();
    document.title = "메시지 보관함 | PROFILE.HUB";
    window.scrollTo(0, 0);
    return;
  }
  inboxPage.hidden = true;
  requestPage.hidden = true;
  if (match && profile) {
    renderProfilePage(profile);
    homeContent.hidden = true;
    profilePage.hidden = false;
    document.body.classList.add("profile-view");
    document.title = `${profile.name} — ${profile.role} | PROFILE.HUB`;
    document.querySelector('meta[name="description"]').content = `${profile.name}님의 프로필과 포트폴리오를 PROFILE.HUB에서 확인하세요.`;
    window.scrollTo(0, 0);
    return;
  }
  homeContent.hidden = false;
  profilePage.hidden = true;
  document.body.classList.remove("profile-view");
  document.title = "PROFILE.HUB — 나의 가능성이 연결되는 곳";
  document.querySelector('meta[name="description"]').content = "나의 가능성이 누군가의 다음 기회로 이어지는 곳, PROFILE.HUB.";
  returnToMatches = false;
}

function updateBackButton() {
  const backButton = document.querySelector("#appBackButton");
  const currentRoute = window.location.hash || "#";
  backButton.hidden = currentRoute === "#" || currentRoute === "#discover";
}

function updateActiveNav() {
  const route = window.location.hash || "#discover";
  let activeRoute = "discover";
  if (/^#request(?:\/|$)|^#inquiry\//.test(route)) activeRoute = "request";
  else if (route === "#inbox") activeRoute = "inbox";
  else if (route === "#market") activeRoute = "market";
  else if (route === "#how-it-works") activeRoute = "how-it-works";
  document.querySelectorAll(".nav-link[data-nav-route]").forEach((link) => {
    const isActive = link.dataset.navRoute === activeRoute;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function handleAppBack() {
  if (routeHistory.length > 1) {
    navigatingBack = true;
    window.history.back();
    return;
  }
  window.location.hash = "discover";
}

function handleHashChange() {
  const currentRoute = window.location.hash || "#";
  if (navigatingBack) {
    if (routeHistory.length > 1 && routeHistory[routeHistory.length - 2] === currentRoute) {
      routeHistory.pop();
    } else if (routeHistory[routeHistory.length - 1] !== currentRoute) {
      routeHistory = [currentRoute];
    }
    navigatingBack = false;
  } else if (routeHistory[routeHistory.length - 1] !== currentRoute) {
    routeHistory.push(currentRoute);
    if (routeHistory.length > 40) routeHistory.shift();
  }
  renderRoute();
  updateBackButton();
  updateActiveNav();
  updateArchiveBadge();
}

function navigateToProfile(profileId) {
  window.location.hash = `profile/${profileId}`;
}

function startNewRequest(recipientId = null) {
  const recipient = profiles.find((profile) => profile.id === recipientId);
  if (recipientId && (!recipient || isRequestUnavailable(recipient))) {
    showToast("이 프로필은 현재 의뢰를 받을 수 없어요. 문의 기능은 계속 이용할 수 있습니다.");
    return;
  }
  projectRequestDraft = null;
  projectAttachments.forEach((attachment) => {
    if (attachment.url) URL.revokeObjectURL(attachment.url);
  });
  projectAttachments = [];
  preselectedRequestProfileId = recipientId;
  try {
    localStorage.removeItem("profileHubCurrentDraft");
  } catch (error) {
    console.error("Could not clear the previous request draft.", error);
    showToast("이전 의뢰 초안을 정리하지 못했어요. 새 의뢰는 계속 작성할 수 있습니다.");
  }
  window.location.hash = "request";
}

function renderAssets() {
  document.querySelector("#marketItems").innerHTML = assets.map((asset) => `
    <article class="asset-card">
      <img src="${imageUrl(asset.image, 500)}" alt="${asset.title}" loading="lazy" />
      <div class="asset-info"><span class="asset-type">${asset.type}</span><h3>${asset.title}</h3><p>${asset.maker} · ${asset.price}</p></div>
    </article>
  `).join("");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function getUnreadInboxRequests() {
  const requests = JSON.parse(localStorage.getItem("profileHubRequests") || "[]");
  if (!Array.isArray(requests)) throw new TypeError("Saved request list is not an array");
  return requests.filter((request) => request && typeof request === "object" && request.isRead !== true)
    .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
}

function updateArchiveBadge() {
  const badge = document.querySelector("#archiveBadge");
  const archiveButton = document.querySelector("#archiveButton");
  try {
    const unreadCount = getUnreadInboxRequests().length;
    badge.hidden = unreadCount === 0;
    badge.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
    archiveButton.setAttribute("aria-label", unreadCount ? `보관함, 읽지 않은 항목 ${unreadCount}개` : "보관함");
  } catch (error) {
    console.error("Could not update the unread inbox badge.", error);
    badge.hidden = true;
    archiveButton.setAttribute("aria-label", "보관함");
  }
}

function renderNotificationPanel() {
  const panel = document.querySelector("#notificationPanel");
  try {
    const unreadRequests = getUnreadInboxRequests();
    panel.innerHTML = `
      <h2>알림</h2>
      ${unreadRequests.length
        ? `<div class="notification-list">${unreadRequests.slice(0, 5).map((request) => {
            const kind = request.kind === "inquiry" ? "문의" : request.kind === "team-application" ? "팀 지원" : "의뢰";
            return `<div class="notification-item"><strong>새 ${kind} 내역</strong><span>${escapeHtml(request.subject || "제목 없는 메시지")} · ${escapeHtml(request.profileName || "프로필 정보 없음")}</span></div>`;
          }).join("")}</div><a class="notification-inbox-link" href="#inbox">보관함에서 확인 ↗</a>`
        : '<p class="notification-empty">새로운 알림이 없어요. 새 메시지와 문의는 이곳에서 확인할 수 있습니다.</p><a class="notification-inbox-link" href="#inbox">보관함 열기 ↗</a>'}
    `;
  } catch (error) {
    console.error("Could not load notifications.", error);
    panel.innerHTML = '<h2>알림</h2><p class="notification-empty">알림을 불러오지 못했어요. 브라우저 저장 공간을 확인해주세요.</p>';
  }
}

function openModal(content) {
  modalContent.innerHTML = content;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector("#modalClose").focus();
}

function getRegisteredIndividualProfiles() {
  return profiles.filter((profile) => profile.type !== "team" && profile.isUserCreated);
}

function openTeamApplication(team) {
  if (!team || team.type !== "team" || !team.recruiting) return;
  const recruitmentRoles = normalizeRecruitmentRoles(team.recruitmentRoles);
  const applicants = getRegisteredIndividualProfiles();
  if (!applicants.length) {
    openModal(`
      <div class="team-join-modal">
        <h2 id="modalTitle">지원 요청 전에 개인 프로필을 만들어주세요</h2>
        <p class="modal-intro">개인 프로필을 등록한 뒤 해당 프로필로 ${escapeHtml(team.name)} 팀에 지원할 수 있어요.</p>
        <button class="button button-dark modal-form-submit" type="button" data-create-personal-profile-for-team="${team.id}">개인 프로필 만들기 <span>↗</span></button>
      </div>
    `);
    return;
  }
  openModal(`
    <div class="team-join-modal">
      <h2 id="modalTitle">${escapeHtml(team.name)} 팀 지원</h2>
      <p class="modal-intro">지원할 모집 분야와 개인 프로필을 선택하고 팀에 전할 소개를 적어주세요.</p>
      <form id="teamApplicationForm" data-team-id="${team.id}">
        <label class="form-field">지원 분야 <span class="required-mark">*</span>
          <select name="recruitmentRoleIndex" required>
            <option value="">지원할 분야를 선택해주세요</option>
            ${recruitmentRoles.map((role, index) => `<option value="${index}">${escapeHtml(role.title)} · ${role.count}명 모집${role.locationCondition ? ` · ${escapeHtml(role.locationCondition)}` : ""}</option>`).join("")}
            ${recruitmentRoles.length ? "" : '<option value="general">팀 모집 분야 문의</option>'}
          </select>
        </label>
        <label class="form-field">참가할 개인 프로필 <span class="required-mark">*</span>
          <select name="applicantProfileId" required>
            <option value="">개인 프로필을 선택해주세요</option>
            ${applicants.map((profile) => `<option value="${profile.id}">${escapeHtml(profile.name)} · ${escapeHtml(profile.role)}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">지원 소개 <span class="required-mark">*</span><textarea name="message" required maxlength="1200" placeholder="지원 분야와 관련된 경험, 팀에 기여할 수 있는 점을 적어주세요."></textarea></label>
        <button class="button button-dark modal-form-submit" type="submit">지원 요청 보내기 <span>↗</span></button>
      </form>
      <p class="request-privacy-note">지원 요청은 이 브라우저에 저장되며, 현재 프로토타입에서는 팀에 실제 전송되지 않습니다.</p>
    </div>
  `);
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function showProfile(profile, openInquiry = false) {
  if (openInquiry) return showForm("inquiry", profile);
  openModal(`
    <div class="profile-modal-head">
      <img src="${imageUrl(profile.image, 240)}" alt="${profile.name} 프로필 사진" />
      <div><h2 id="modalTitle">${profile.name}</h2><p>${profile.role}</p><p style="margin-top:5px;color:#777870">★ ${profile.rating} <span style="color:#aaa">(${profile.reviews}개 리뷰)</span></p></div>
    </div>
    <p class="profile-modal-bio">${profile.bio} 포트폴리오와 작업 경험을 바탕으로 좋은 결과물을 함께 만들어갑니다. 편하게 이야기를 시작해보세요.</p>
    <div class="profile-modal-tags">${profile.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}<span class="tag">${profile.categoryName}</span></div>
    <div class="profile-modal-actions">
      <button class="button button-primary" data-modal-inquiry="${profile.id}">프로필 문의하기 <span>↗</span></button>
      <button class="button button-dark" data-modal-request="${profile.id}" ${isRequestUnavailable(profile) ? 'disabled aria-label="의뢰 불가 상태입니다"' : ""}>${isRequestUnavailable(profile) ? "현재 의뢰 불가" : '이 사람에게 의뢰하기 <span>↗</span>'}</button>
    </div>
  `);
}

function showForm(type, profile = null, draft = null) {
  const isInquiry = type === "inquiry";
  const isProject = type === "project";
  const title = isInquiry ? `${profile.name}님에게 문의하기` : profile ? `${profile.name}님에게 의뢰하기` : "어떤 의뢰가 필요하세요?";
  const intro = isInquiry
    ? "궁금한 점이나 협업 제안을 남겨주세요. 상대방이 확인 후 답변할 수 있어요."
    : isProject
      ? "필요한 일과 키워드를 알려주시면, 등록된 프로필 중 잘 맞는 사람을 찾아드려요."
      : "의뢰 내용을 남기면 이 프로필의 크리에이터에게 바로 요청할 수 있어요.";
  openModal(`
    <h2 id="modalTitle">${title}</h2><p class="modal-intro">${intro}</p>
    <form id="requestForm" data-form-mode="${isProject ? "project" : isInquiry ? "inquiry" : "direct-request"}" ${profile ? `data-profile-id="${profile.id}"` : ""}>
      ${!profile && !isInquiry ? `<label class="form-field">필요한 분야<select name="category"><option value="">분야 상관없이 추천받기</option><option value="design">디자인</option><option value="photo">사진 · 영상</option><option value="writing">글 · 콘텐츠</option><option value="development">개발 · 기술</option><option value="music">음악 · 사운드</option></select></label>` : ""}
      <label class="form-field">${isInquiry ? "문의 제목" : "의뢰 제목"}<input name="subject" required maxlength="80" placeholder="${isInquiry ? "예: 브랜드 협업을 제안드리고 싶어요" : "예: 신규 브랜드 웹사이트 제작"}" /></label>
      <label class="form-field">${isInquiry ? "메시지" : isProject ? "필요한 작업과 원하는 결과를 알려주세요" : "어떤 일을 함께하고 싶으신가요?"}<textarea name="message" required maxlength="1200" placeholder="${isInquiry ? "궁금한 점이나 제안 내용을 적어주세요." : "예: 신규 브랜드 로고와 웹사이트 디자인이 필요해요. 브랜딩 경험과 Figma 작업물을 보고 싶어요."}"></textarea></label>
      ${!isInquiry ? `<label class="form-field">예산 범위<select name="budget" required><option value="">예산을 선택해주세요</option><option>30만원 미만</option><option>30~100만원</option><option>100~300만원</option><option>300만원 이상</option><option>협의 가능</option></select></label>` : ""}
      <div class="request-inbox-note"><strong>답변은 메시지 보관함에서 확인해요</strong><span>상대방의 답변과 대화는 사이트 안에서 이어집니다.</span></div>
      <button class="button button-dark modal-form-submit" type="submit">${isInquiry ? "문의 보내기" : isProject ? "맞는 프로필 찾기" : "의뢰 요청 보내기"} <span>↗</span></button>
    </form>
  `);
  if (draft) {
    const form = modalContent.querySelector("#requestForm");
    form.elements.subject.value = draft.subject;
    form.elements.message.value = draft.message;
    form.elements.budget.value = draft.budget;
    if (form.elements.category) form.elements.category.value = draft.category;
  }
}

const requestCategoryNames = {
  design: "디자인",
  photo: "사진 · 영상",
  writing: "글 · 콘텐츠",
  development: "개발 · 기술",
  music: "음악 · 사운드"
};
const requestTypeNames = {
  project: "프로젝트 의뢰",
  personal: "개인 작업 의뢰",
  collaboration: "협업 제안",
  other: "기타 의뢰"
};
const keywordAliases = {
  "로고": ["브랜딩", "아트디렉션", "디자인", "일러스트"],
  "브랜드": ["브랜딩"],
  "브랜딩": ["브랜드"],
  "홈페이지": ["웹사이트", "웹", "웹앱", "프론트엔드"],
  "웹사이트": ["웹", "웹앱", "프론트엔드"],
  "상세페이지": ["디자인", "브랜딩"],
  "제품사진": ["사진", "촬영", "에디토리얼"],
  "영상촬영": ["영상", "촬영", "브랜드 필름"],
  "SNS콘텐츠": ["SNS", "콘텐츠", "콘텐츠 전략"],
  "앱개발": ["개발", "React", "프로덕트"],
  "사운드트랙": ["OST", "작곡", "사운드"]
};
const ignoredKeywords = new Set(["그리고", "있어요", "필요해요", "원해요", "해주세요", "함께", "관련", "프로젝트", "작업", "좋은", "싶어요", "싶습니다", "위한", "새로운", "의뢰하고", "확인하고", "포트폴리오", "포트폴리오를"]);

function findMatchingProfiles(draft) {
  const normalizeKeyword = (word) => word.toLocaleLowerCase("ko")
    .replace(/(에서|으로|에게|한테|부터|까지|처럼|보다|마다|은|는|이|가|을|를|의|와|과|로|도|만|에|하고|이고|이며|해서|하면|할)$/u, "");
  const tokenize = (value) => (value.toLocaleLowerCase("ko").match(/[가-힣]+|[a-z0-9+#.]+/gi) || [])
    .map(normalizeKeyword)
    .filter((word) => word && !ignoredKeywords.has(word) && (word.length > 1 || keywordAliases[word]));
  const titleKeywords = new Set(tokenize(draft.subject));
  const descriptionKeywords = new Set(tokenize(draft.message));
  const keywords = new Map();
  titleKeywords.forEach((word) => keywords.set(word, 3));
  descriptionKeywords.forEach((word) => keywords.set(word, Math.max(keywords.get(word) || 0, 1)));

  return profiles.map((profile) => {
    const memberKeywords = (profile.members || []).map((member) => `${member.name} ${member.role}`).join(" ");
      const recruitmentKeywords = normalizeRecruitmentRoles(profile.recruitmentRoles).map((role) => `${role.title} ${role.details}`).join(" ");
      const profileDocument = `${profile.name} ${profile.role} ${profile.categoryName} ${profile.bio} ${profile.tags.join(" ")} ${memberKeywords} ${recruitmentKeywords}`;
    const profileKeywords = new Set(tokenize(profileDocument));
    const document = [...profileKeywords].join(" ");
    const matchedKeywords = [];
    let score = 0;
    keywords.forEach((weight, keyword) => {
      const aliases = keywordAliases[keyword] || [];
      if (profileKeywords.has(keyword)) {
        score += weight;
        matchedKeywords.push(keyword);
      } else {
        const matchingAlias = aliases.find((alias) => document.includes(normalizeKeyword(alias)));
        if (matchingAlias) {
          score += weight * 0.8;
          matchedKeywords.push(keyword);
        }
      }
    });
    const categoryMatches = draft.category && draft.category !== "all" && profile.category === draft.category;
    if (categoryMatches) score += 4;
    return { profile, score, matchedKeywords, categoryMatches };
  })
    .filter((match) => match.score > 0)
    .sort((a, b) => Number(normalizeAvailability(a.profile.availability) === "의뢰 불가") - Number(normalizeAvailability(b.profile.availability) === "의뢰 불가") ||
      b.score - a.score || Number(b.profile.rating) - Number(a.profile.rating) || a.profile.name.localeCompare(b.profile.name, "ko"))
    .filter((match, index, ranked) => match.score >= Math.max(2, ranked[0].score * 0.35) && index < 4);
}

function showProjectMatches(draft) {
  projectRequestDraft = draft;
  const matches = findMatchingProfiles(draft);
  const summaryCategory = requestCategoryNames[draft.category] || "전체 분야";
  openModal(`
    <h2 id="modalTitle">${matches.length ? "이런 분들과 함께할 수 있어요" : "아직 딱 맞는 프로필이 없어요"}</h2>
    <p class="modal-intro">${matches.length ? `작성하신 의뢰 내용과 등록된 프로필의 분야, 소개, 보유 키워드를 비교해 추천해요.` : "분야나 키워드를 조금 바꿔 다시 찾아보세요. 요청 내용은 그대로 유지됩니다."}</p>
    <div class="match-summary"><strong id="matchSummaryTitle"></strong><br /><span id="matchSummaryBody"></span></div>
    ${matches.length ? `<div class="match-list">${matches.map(({ profile, matchedKeywords, categoryMatches }) => `
      <article class="match-card">
        <img src="${imageUrl(profile.image, 180)}" alt="${profile.name} 프로필 사진" />
        <div class="match-card-info">
          <h3>${profile.name}</h3>
          <p>${profile.role}</p>
          <div class="match-card-tags">${profile.tags.slice(0, 3).map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
          <span class="match-score">${matchedKeywords.length ? `일치 키워드: ${matchedKeywords.slice(0, 3).map(escapeHtml).join(", ")}` : `${profile.categoryName} 분야 일치`}${categoryMatches && matchedKeywords.length ? " · 요청 분야 일치" : ""}</span>
        </div>
        <button class="button button-outline match-profile-button" data-view-recipient="${profile.id}">프로필 확인 <span>↗</span></button>
      </article>
    `).join("")}</div>` : `<div class="match-empty"><strong>다른 키워드로 다시 검색해보세요</strong><p>예: 브랜딩, 로고, UX/UI, 사진 촬영, 콘텐츠, React, 작곡</p></div>`}
    <button class="button button-quiet match-back" data-edit-project>← 의뢰 내용 수정하기</button>
  `);
  modalContent.querySelector("#matchSummaryTitle").textContent = draft.subject;
  modalContent.querySelector("#matchSummaryBody").textContent = `${summaryCategory} · ${draft.budget} · ${draft.message}`;
}

function showRecipientConfirmation(profile, draft) {
  openModal(`
    <h2 id="modalTitle">${profile.name}님에게 의뢰할까요?</h2>
    <p class="modal-intro">${profile.role} · ${profile.price}</p>
    <div class="profile-modal-head"><img src="${imageUrl(profile.image, 240)}" alt="${profile.name} 프로필 사진" /><div><h2 style="font-size:16px">${profile.name}</h2><p>${profile.tags.join(" · ")}</p></div></div>
    <div class="request-review">
      <span>의뢰</span><strong id="reviewSubject"></strong>
      <span>요청 내용</span><strong id="reviewMessage"></strong>
      <span>예산</span><strong id="reviewBudget"></strong>
    </div>
    <button class="button button-dark modal-form-submit" data-send-request="${profile.id}">이 프로필에 의뢰 요청하기 <span>↗</span></button>
    <p class="demo-delivery-note">프로토타입에서는 요청 내역이 이 브라우저에 저장됩니다. 실제 상대방에게 전달하려면 계정·서버 연동이 필요합니다.</p>
    <button class="button button-quiet match-back" data-back-to-matches>← 추천 프로필로 돌아가기</button>
  `);
  modalContent.querySelector("#reviewSubject").textContent = draft.subject;
  modalContent.querySelector("#reviewMessage").textContent = draft.message;
  modalContent.querySelector("#reviewBudget").textContent = draft.budget || "협의 가능";
}

function saveProjectRequest(profile, draft, kind = "project") {
  if (kind !== "inquiry" && isRequestUnavailable(profile)) {
    showToast("이 프로필은 현재 의뢰를 받을 수 없어요.");
    return false;
  }
  const request = {
    id: `${Date.now()}-${profile.id}`,
    profileId: profile.id,
    profileName: profile.name,
    kind: draft.requestType || kind,
    requestType: draft.requestType || "",
    subject: draft.subject,
    message: draft.message,
    category: draft.category || "",
    deliverables: draft.deliverables || "",
    budget: draft.budget || "",
    deadline: draft.deadline || "",
    referenceUrl: draft.referenceUrl || "",
    attachments: (draft.attachments || []).map((attachment) => attachment.name),
    status: "pending",
    isRead: false,
    createdAt: new Date().toISOString()
  };
  try {
    const savedRequests = JSON.parse(localStorage.getItem("profileHubRequests") || "[]");
    if (!Array.isArray(savedRequests)) throw new TypeError("Saved request list is not an array");
    savedRequests.push(request);
    localStorage.setItem("profileHubRequests", JSON.stringify(savedRequests));
  } catch (error) {
    console.error("Could not save the request in browser storage.", error);
    showToast("요청을 브라우저에 저장하지 못했어요. 저장 공간을 확인하고 다시 시도해주세요.");
    return false;
  }
  updateArchiveBadge();
  return true;
}

function syncRecruitmentRolesField(form) {
  const isRecruiting = form.elements.profileType.value === "team" && form.elements.recruiting.value === "true";
  const field = form.querySelector("#signupRecruitmentRolesField");
  field.hidden = !isRecruiting;
  const list = form.querySelector("#signupRecruitmentRolesList");
  if (isRecruiting && !list.children.length) appendRecruitmentRoleInput(form);
  list.querySelectorAll("input, textarea").forEach((input) => {
    input.disabled = !isRecruiting;
    input.required = isRecruiting;
  });
  updateRecruitmentRoleRemoveButtons(form);
}

function appendRecruitmentRoleInput(form, role = {}) {
  const list = form.querySelector("#signupRecruitmentRolesList");
  const index = list.children.length + 1;
  list.insertAdjacentHTML("beforeend", `
    <fieldset class="recruitment-role-entry">
      <legend>모집 분야 ${index}</legend>
      <button class="recruitment-role-remove" type="button" data-remove-recruitment-role aria-label="모집 분야 ${index} 삭제">삭제</button>
      <label class="form-field">모집 직무 · 분야<input name="recruitmentRoleTitle" required maxlength="80" value="${escapeHtml(role.title || "")}" placeholder="예: 프론트엔드 개발자" /></label>
      <label class="form-field">모집 인원<input name="recruitmentRoleCount" type="number" required min="1" max="99" value="${escapeHtml(role.count || 1)}" /></label>
      <label class="form-field">지역 조건 <span class="field-hint">선택 사항 · 예: 서울 대면, 수도권, 지역 무관(온라인)</span><input name="recruitmentRoleLocation" maxlength="160" value="${escapeHtml(role.locationCondition || "")}" placeholder="예: 서울 대면 협업, 일부 원격 가능" /></label>
      <label class="form-field">상세 업무와 지원 조건<textarea name="recruitmentRoleDetails" required maxlength="1000" rows="3" placeholder="담당 업무, 필요한 경험·기술, 활동 방식 등을 적어주세요.">${escapeHtml(role.details || "")}</textarea></label>
    </fieldset>
  `);
  const entry = list.lastElementChild;
  entry.querySelectorAll("input, textarea").forEach((input) => {
    input.disabled = form.elements.profileType.value !== "team" || form.elements.recruiting.value !== "true";
    input.required = !input.disabled;
  });
  updateRecruitmentRoleRemoveButtons(form);
}

function updateRecruitmentRoleRemoveButtons(form) {
  const entries = form.querySelectorAll(".recruitment-role-entry");
  entries.forEach((entry) => {
    entry.querySelector("[data-remove-recruitment-role]").disabled = entries.length === 1;
  });
}

function openSignup(defaults = {}) {
  openModal(`
    <h2 id="modalTitle">나 또는 우리 팀을 소개해요</h2>
    <p class="modal-intro">개인 프로필이나 여러 명이 함께하는 팀 프로필을 만들 수 있어요.</p>
    <form id="requestForm" data-form-mode="signup">
      <label class="form-field">프로필 유형<select name="profileType" id="signupProfileType"><option value="individual">개인 프로필</option><option value="team">팀 프로필 · 여러 명이 함께</option></select></label>
      <label class="form-field"><span id="signupNameLabel">이름 또는 활동명</span><input name="name" required maxlength="60" placeholder="어떻게 불리고 싶으세요?" /></label>
      <label class="form-field"><span id="signupRoleLabel">주로 하는 일</span><input name="role" required maxlength="100" placeholder="예: 브랜드 디자이너, 영상 크리에이터" /></label>
      <label class="form-field">주요 분야<select name="category" required><option value="">분야를 선택해주세요</option><option value="design">디자인</option><option value="photo">사진 · 영상</option><option value="writing">글 · 콘텐츠</option><option value="development">개발 · 기술</option><option value="music">음악 · 사운드</option></select></label>
      <label class="form-field">활동 지역<input name="location" required maxlength="40" placeholder="예: 서울, 부산, 온라인" /></label>
      <label class="form-field">현재 상태<select name="availability"><option value="의뢰 가능">의뢰 가능</option><option value="작업 중">작업 중</option><option value="의뢰 불가">의뢰 불가</option></select></label>
      <label class="form-field">소개<textarea name="bio" required maxlength="500" placeholder="어떤 일을 하고, 어떤 의뢰를 받고 싶은지 소개해주세요."></textarea></label>
      <label class="form-field">기술 · 키워드<input name="tags" required maxlength="180" placeholder="쉼표로 구분해 입력해주세요. 예: 브랜딩, Figma, 패키지" /></label>
      <label class="form-field" id="signupMembersField" hidden>팀 멤버 개인 프로필과 역할<textarea name="members" rows="3" placeholder="한 줄에 한 명씩 입력해주세요. 예: 홍길동 - 브랜드 디렉터"></textarea><span class="field-hint">팀원은 개인 프로필을 먼저 만든 뒤, 등록된 이름과 동일하게 입력해주세요. 팀 프로필에서 각 개인 프로필로 연결됩니다.</span></label>
      <label class="form-field" id="signupRecruitmentField" hidden>팀원 모집 상태<select name="recruiting"><option value="false">현재 모집하지 않음</option><option value="true">팀원 모집 중</option></select><span class="field-hint">모집 중으로 설정한 팀 프로필의 모집 공고에 지원 요청 버튼이 표시됩니다.</span></label>
      <section class="form-field recruitment-roles-field" id="signupRecruitmentRolesField" hidden>
        <div class="recruitment-roles-field-heading"><strong>모집 분야별 상세 공고</strong><span class="field-hint">각 분야를 따로 등록하면 지원자가 공고별 상세 내용을 확인할 수 있어요.</span></div>
        <div id="signupRecruitmentRolesList"></div>
        <button class="button button-outline recruitment-role-add" type="button" data-add-recruitment-role>+ 모집 분야 추가</button>
      </section>
      <button class="button button-dark modal-form-submit" type="submit">프로필 만들기 <span>↗</span></button>
    </form>
  `);
  const form = modalContent.querySelector("#requestForm");
  form.elements.members.required = false;
  form.elements.members.disabled = true;
  if (defaults.profileType) form.elements.profileType.value = defaults.profileType;
  if (defaults.name) form.elements.name.value = defaults.name;
  if (defaults.role) form.elements.role.value = defaults.role;
  if (defaults.profileType === "team") {
    modalContent.querySelector("#signupMembersField").hidden = false;
    modalContent.querySelector("#signupRecruitmentField").hidden = false;
    form.elements.members.disabled = false;
    form.elements.members.required = true;
    syncRecruitmentRolesField(form);
    modalContent.querySelector("#signupNameLabel").textContent = "팀 이름";
    modalContent.querySelector("#signupRoleLabel").textContent = "팀의 주요 역할";
  }
}

function loadUserProfiles() {
  try {
    const savedProfiles = JSON.parse(localStorage.getItem("profileHubUserProfiles") || "[]");
    if (!Array.isArray(savedProfiles)) throw new TypeError("Saved profile collection is not an array");
    savedProfiles.forEach((profile) => {
      if (!profile || !Number.isInteger(profile.id) || !profile.name || !profile.role || !Array.isArray(profile.tags)) {
        throw new TypeError("Saved profile has an invalid shape");
      }
      profile.isUserCreated = true;
      profile.availability = normalizeAvailability(profile.availability);
      if (profile.type === "team") {
        profile.recruiting = profile.recruiting === true;
        profile.recruitmentRoles = normalizeRecruitmentRoles(profile.recruitmentRoles);
      }
      if (profile.type === "team") {
        profile.members = (profile.members || []).map((member) => {
          const memberProfile = profiles.find((candidate) => candidate.type !== "team" &&
            (candidate.id === member.profileId || candidate.name === member.name));
          return memberProfile ? { ...member, profileId: memberProfile.id } : member;
        });
      }
      if (!profiles.some((existing) => existing.id === profile.id)) profiles.push(profile);
    });
  } catch (error) {
    console.error("Could not load saved profile entries.", error);
    showToast("저장된 프로필을 불러오지 못했어요. 브라우저 저장 공간을 확인해주세요.");
  }
}

function createProfileFromSignup(form) {
  const values = new FormData(form);
  const profileType = values.get("profileType");
  const members = String(values.get("members") || "").split(/[\n,;]+/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, ...roleParts] = entry.split(/\s*[-–—:]\s*/);
      return { name: name.trim(), role: roleParts.join(" · ").trim() || "팀 멤버", image: "photo-1500648767791-00dcc994a43e" };
    });
  if (profileType === "team" && members.length < 2) {
    form.elements.members.setCustomValidity("팀 프로필에는 두 명 이상의 멤버를 입력해주세요.");
    form.elements.members.reportValidity();
    form.elements.members.setCustomValidity("");
    return false;
  }
  const unlinkedMembers = profileType === "team"
    ? members.filter((member) => !profiles.some((profile) => profile.type !== "team" && profile.name === member.name))
    : [];
  if (unlinkedMembers.length) {
    form.elements.members.setCustomValidity(`팀원 개인 프로필을 찾지 못했어요: ${unlinkedMembers.map((member) => member.name).join(", ")}. 먼저 개인 프로필을 등록하고 이름을 동일하게 입력해주세요.`);
    form.elements.members.reportValidity();
    form.elements.members.setCustomValidity("");
    return false;
  }
  const recruiting = profileType === "team" && values.get("recruiting") === "true";
  const recruitmentRoles = recruiting
    ? [...form.querySelectorAll(".recruitment-role-entry")].map((entry) => ({
        title: entry.querySelector('[name="recruitmentRoleTitle"]').value.trim(),
        count: Number(entry.querySelector('[name="recruitmentRoleCount"]').value),
        locationCondition: entry.querySelector('[name="recruitmentRoleLocation"]').value.trim(),
        details: entry.querySelector('[name="recruitmentRoleDetails"]').value.trim()
      }))
    : [];
  if (recruiting && !recruitmentRoles.length) {
    showToast("팀원 모집 중이라면 모집 분야를 한 개 이상 추가해주세요.");
    return false;
  }
  const category = values.get("category");
  const linkedMembers = profileType === "team" ? members.map((member) => {
    const memberProfile = profiles.find((candidate) => candidate.type !== "team" && candidate.name === member.name);
    return { ...member, profileId: memberProfile.id };
  }) : [];
  const profile = {
    id: Math.max(...profiles.map((item) => item.id)) + 1,
    type: profileType,
    name: String(values.get("name")).trim(),
    role: String(values.get("role")).trim(),
    category,
    categoryName: requestCategoryNames[category],
    location: String(values.get("location")).trim(),
    image: profileType === "team" ? "photo-1524758631624-e2822e304c36" : "photo-1534528741775-53994a69daeb",
    bio: String(values.get("bio")).trim(),
    tags: String(values.get("tags")).split(/[,，]/).map((tag) => tag.trim()).filter(Boolean).slice(0, 8),
    price: "협의 가능",
    availability: normalizeAvailability(values.get("availability")),
    recruiting,
    recruitmentRoles: recruiting ? recruitmentRoles : [],
    isUserCreated: true,
    rating: "신규",
    reviews: 0,
    members: linkedMembers
  };
  try {
    const savedProfiles = JSON.parse(localStorage.getItem("profileHubUserProfiles") || "[]");
    if (!Array.isArray(savedProfiles)) throw new TypeError("Saved profile collection is not an array");
    localStorage.setItem("profileHubUserProfiles", JSON.stringify([...savedProfiles, profile]));
  } catch (error) {
    console.error("Could not save the created profile.", error);
    showToast("프로필을 저장하지 못했어요. 브라우저 저장 공간을 확인해주세요.");
    return false;
  }
  profiles.push(profile);
  return true;
}

function updateCategory(category) {
  selectedCategory = category;
  categoryFilter.value = category;
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === category));
  renderProfiles();
}

document.querySelector("#filterChips").addEventListener("click", (event) => {
  const chip = event.target.closest("[data-category]");
  if (chip) updateCategory(chip.dataset.category);
});
categoryFilter.addEventListener("change", () => updateCategory(categoryFilter.value));
searchInput.addEventListener("input", () => { query = searchInput.value; renderProfiles(); });
document.querySelector("#searchButton").addEventListener("click", () => { query = searchInput.value; renderProfiles(); document.querySelector("#talentGrid").scrollIntoView({ behavior: "smooth", block: "start" }); });
document.querySelector("#resetSearch").addEventListener("click", () => { searchInput.value = ""; query = ""; updateCategory("all"); });
document.querySelector("#talentGrid").addEventListener("click", (event) => {
  const recruitmentRole = event.target.closest("[data-recruitment-role]");
  if (recruitmentRole) {
    const team = profiles.find((profile) => profile.id === Number(recruitmentRole.dataset.recruitmentTeam));
    const role = normalizeRecruitmentRoles(team?.recruitmentRoles)[Number(recruitmentRole.dataset.recruitmentRole)];
    openRecruitmentRoleDetails(team, role);
    return;
  }
  const bookmark = event.target.closest("[data-bookmark]");
  if (bookmark) {
    toggleProfileInterest(Number(bookmark.dataset.bookmark));
    return;
  }
  const contactButton = event.target.closest("[data-contact]");
  if (contactButton) {
    window.location.hash = `inquiry/${Number(contactButton.dataset.contact)}`;
    return;
  }
  const photo = event.target.closest("[data-profile]");
  if (photo) navigateToProfile(Number(photo.dataset.profile));
  const profileButton = event.target.closest("[data-view-profile]");
  if (profileButton) navigateToProfile(Number(profileButton.dataset.viewProfile));
});
document.querySelector("#talentGrid").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches("[data-profile]")) navigateToProfile(Number(event.target.dataset.profile));
});
document.querySelector("#profilePage").addEventListener("click", (event) => {
  const viewAllMembers = event.target.closest("[data-view-all-team-members]");
  if (viewAllMembers) {
    openTeamMembersModal(Number(viewAllMembers.dataset.viewAllTeamMembers));
    return;
  }
  const recruitmentRole = event.target.closest("[data-recruitment-role]");
  if (recruitmentRole) {
    const team = profiles.find((profile) => profile.id === Number(recruitmentRole.dataset.recruitmentTeam));
    const role = normalizeRecruitmentRoles(team?.recruitmentRoles)[Number(recruitmentRole.dataset.recruitmentRole)];
    openRecruitmentRoleDetails(team, role);
    return;
  }
  const interestButton = event.target.closest("[data-profile-interest]");
  if (interestButton) {
    toggleProfileInterest(Number(interestButton.dataset.profileInterest));
    return;
  }
  const applicationButton = event.target.closest("[data-team-apply]");
  if (applicationButton) {
    openTeamApplication(profiles.find((item) => item.id === Number(applicationButton.dataset.teamApply)));
    return;
  }
  const registerMemberButton = event.target.closest("[data-register-member-profile]");
  if (registerMemberButton) {
    openSignup({
      profileType: "individual",
      name: registerMemberButton.dataset.memberName,
      role: registerMemberButton.dataset.memberRole
    });
    return;
  }
  const selectProfile = event.target.closest("[data-select-profile-for-request]");
  if (selectProfile && projectRequestDraft) {
    const profile = profiles.find((item) => item.id === Number(selectProfile.dataset.selectProfileForRequest));
    if (profile && !isRequestUnavailable(profile)) window.location.hash = `request/confirm/${profile.id}`;
    return;
  }
  const contactButton = event.target.closest("[data-profile-contact]");
  const requestButton = event.target.closest("[data-profile-request]");
  if (contactButton || requestButton) {
    const profileId = Number((contactButton || requestButton).dataset[contactButton ? "profileContact" : "profileRequest"]);
    if (profiles.some((item) => item.id === profileId)) {
      if (contactButton) {
        window.location.hash = `inquiry/${profileId}`;
      } else {
        startNewRequest(profileId);
      }
    }
    return;
  }
  if (event.target.closest("[data-profile-back]")) {
    window.location.hash = "request/matches";
  }
});
const requestPage = document.querySelector("#requestPage");
requestPage.addEventListener("click", (event) => {
  const removeAttachment = event.target.closest("[data-remove-attachment]");
  if (removeAttachment) {
    const [removed] = projectAttachments.splice(Number(removeAttachment.dataset.removeAttachment), 1);
    if (removed?.url) URL.revokeObjectURL(removed.url);
    renderRequestAttachments();
    return;
  }
  if (event.target.closest("[data-request-home]")) {
    window.location.hash = "discover";
    return;
  }
  if (event.target.closest("[data-edit-request]")) {
    window.location.hash = "request";
    return;
  }
  const viewRecipient = event.target.closest("[data-view-recipient]");
  if (viewRecipient) {
    const profileId = Number(viewRecipient.dataset.viewRecipient);
    if (profiles.some((item) => item.id === profileId)) {
      returnToMatches = true;
      window.location.hash = `profile/${profileId}`;
    }
    return;
  }
  const applyButton = event.target.closest("[data-apply-to-profile]");
  if (applyButton) {
    const profileId = Number(applyButton.dataset.applyToProfile);
    const profile = profiles.find((item) => item.id === profileId);
    if (profile && !isRequestUnavailable(profile)) window.location.hash = `request/confirm/${profileId}`;
    return;
  }
  if (event.target.closest("[data-confirm-back]")) {
    window.location.hash = "request/matches";
    return;
  }
  const viewFromConfirm = event.target.closest("[data-view-profile-from-confirm]");
  if (viewFromConfirm) {
    const profileId = Number(viewFromConfirm.dataset.viewProfileFromConfirm);
    if (profiles.some((item) => item.id === profileId)) {
      returnToMatches = true;
      window.location.hash = `profile/${profileId}`;
    }
    return;
  }
  const sendRequest = event.target.closest("[data-send-page-request]");
  if (sendRequest && projectRequestDraft) {
    const profile = profiles.find((item) => item.id === Number(sendRequest.dataset.sendPageRequest));
    if (profile && isRequestUnavailable(profile)) {
      showToast("이 프로필은 현재 의뢰를 받을 수 없어요.");
      return;
    }
    if (profile && saveProjectRequest(profile, projectRequestDraft)) {
      window.location.hash = `request/sent/${profile.id}`;
      preselectedRequestProfileId = null;
      try {
        localStorage.removeItem("profileHubCurrentDraft");
      } catch (error) {
        console.error("Could not clear the completed project draft.", error);
      }
    }
  }
});
document.querySelector("#inboxPage").addEventListener("click", (event) => {
  if (event.target.closest("[data-inbox-back]")) {
    window.location.hash = "discover";
    return;
  }
  if (event.target.closest("[data-reload-inbox]")) renderMessageInbox();
});
requestPage.addEventListener("change", (event) => {
  if (event.target.id === "projectFiles") handleProjectFiles(Array.from(event.target.files || []));
});
requestPage.addEventListener("submit", (event) => {
  if (event.target.id === "inquiryPageForm") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const form = event.target;
    const profile = profiles.find((item) => item.id === Number(form.dataset.profileId));
    if (!profile) {
      showToast("문의할 프로필을 찾지 못했어요. 새로고침 후 다시 시도해주세요.");
      return;
    }
    const values = new FormData(form);
    const inquiry = {
      subject: String(values.get("subject")).trim(),
      message: String(values.get("message")).trim()
    };
    if (saveProjectRequest(profile, inquiry, "inquiry")) {
      window.location.hash = `inquiry/${profile.id}/sent`;
    }
    return;
  }
  if (event.target.id !== "projectRequestPageForm") return;
  event.preventDefault();
  if (!event.target.reportValidity()) return;
  const values = new FormData(event.target);
  projectRequestDraft = {
    requestType: values.get("requestType"),
    subject: String(values.get("subject")).trim(),
    category: values.get("category") === "all" ? "" : values.get("category"),
    message: String(values.get("message")).trim(),
    deliverables: String(values.get("deliverables") || "").trim(),
    budget: values.get("budget"),
    deadline: values.get("deadline"),
    referenceUrl: String(values.get("referenceUrl") || "").trim(),
    attachments: projectAttachments.map(({ name, type, size }) => ({ name, type, size })),
    recipientId: preselectedRequestProfileId
  };
  if (preselectedRequestProfileId) {
    const recipient = profiles.find((profile) => profile.id === preselectedRequestProfileId);
    if (!recipient) {
      showToast("의뢰 대상 프로필을 찾지 못했어요. 프로필을 다시 선택해주세요.");
      return;
    }
    if (!saveProjectRequest(recipient, projectRequestDraft)) return;
    projectAttachments.forEach((attachment) => {
      if (attachment.url) URL.revokeObjectURL(attachment.url);
    });
    projectAttachments = [];
    preselectedRequestProfileId = null;
    try {
      localStorage.removeItem("profileHubCurrentDraft");
    } catch (error) {
      console.error("Could not clear the completed direct request draft.", error);
      showToast("의뢰는 저장했지만 임시 초안을 정리하지 못했어요.");
    }
    window.location.hash = `request/sent/${recipient.id}`;
    return;
  }
  try {
    localStorage.setItem("profileHubCurrentDraft", JSON.stringify(projectRequestDraft));
  } catch (error) {
    console.error("Could not save the request draft.", error);
    showToast("의뢰 초안을 브라우저에 저장하지 못했지만 추천 결과는 계속 볼 수 있어요.");
  }
  window.location.hash = preselectedRequestProfileId ? `request/confirm/${preselectedRequestProfileId}` : "request/matches";
});
document.querySelector("#modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => { if (event.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
  if (event.key === "Escape" && !notificationPanel.hidden) {
    notificationPanel.hidden = true;
    notificationButton.setAttribute("aria-expanded", "false");
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.focus(); }
});
modalContent.addEventListener("click", (event) => {
  const teamMemberProfile = event.target.closest("[data-team-member-profile]");
  if (teamMemberProfile) {
    const profileId = Number(teamMemberProfile.dataset.teamMemberProfile);
    if (profiles.some((profile) => profile.id === profileId && profile.type !== "team")) {
      closeModal();
      navigateToProfile(profileId);
    }
    return;
  }
  const registerTeamMember = event.target.closest("[data-register-member-profile]");
  if (registerTeamMember) {
    openSignup({
      profileType: "individual",
      name: registerTeamMember.dataset.memberName,
      role: registerTeamMember.dataset.memberRole
    });
    return;
  }
  if (event.target.closest("[data-close-recruitment-details]")) {
    closeModal();
    return;
  }
  const addRecruitmentRole = event.target.closest("[data-add-recruitment-role]");
  if (addRecruitmentRole) {
    appendRecruitmentRoleInput(addRecruitmentRole.closest("form"));
    return;
  }
  const removeRecruitmentRole = event.target.closest("[data-remove-recruitment-role]");
  if (removeRecruitmentRole) {
    const form = removeRecruitmentRole.closest("form");
    const entries = form.querySelectorAll(".recruitment-role-entry");
    if (entries.length > 1) {
      removeRecruitmentRole.closest(".recruitment-role-entry").remove();
      updateRecruitmentRoleRemoveButtons(form);
    }
    return;
  }
  const createPersonalProfile = event.target.closest("[data-create-personal-profile-for-team]");
  if (createPersonalProfile) {
    pendingTeamApplicationProfileId = Number(createPersonalProfile.dataset.createPersonalProfileForTeam);
    openSignup({ profileType: "individual" });
    return;
  }
  const inquiry = event.target.closest("[data-modal-inquiry]");
  const request = event.target.closest("[data-modal-request]");
  if (inquiry || request) {
    const profile = profiles.find((item) => item.id === Number((inquiry || request).dataset[inquiry ? "modalInquiry" : "modalRequest"]));
    if (request && profile && isRequestUnavailable(profile)) {
      showToast("이 프로필은 현재 의뢰를 받을 수 없어요. 문의 기능은 계속 이용할 수 있습니다.");
      return;
    }
    showForm(inquiry ? "inquiry" : "request", profile);
    return;
  }
  const viewRecipient = event.target.closest("[data-view-recipient]");
  if (viewRecipient) {
    const profileId = Number(viewRecipient.dataset.viewRecipient);
    if (profiles.some((item) => item.id === profileId)) {
      returnToMatches = true;
      closeModal();
      navigateToProfile(profileId);
    }
    return;
  }
  if (event.target.closest("[data-edit-project]")) {
    window.location.hash = "request";
    return;
  }
  if (event.target.closest("[data-back-to-matches]") && projectRequestDraft) {
    returnToMatches = true;
    window.location.hash = "request/matches";
    return;
  }
  const sendRequest = event.target.closest("[data-send-request]");
  if (sendRequest && projectRequestDraft) {
    const profile = profiles.find((item) => item.id === Number(sendRequest.dataset.sendRequest));
    if (profile && saveProjectRequest(profile, projectRequestDraft)) {
      closeModal();
      window.location.hash = "inbox";
    }
  }
});
modalContent.addEventListener("submit", (event) => {
  if (event.target.id === "teamApplicationForm") {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    const form = event.target;
    const team = profiles.find((item) => item.id === Number(form.dataset.teamId) && item.type === "team" && item.recruiting);
    const values = new FormData(form);
    const applicant = profiles.find((item) => item.id === Number(values.get("applicantProfileId")) && item.type !== "team" && item.isUserCreated);
    const recruitmentRoles = normalizeRecruitmentRoles(team?.recruitmentRoles);
    const roleIndex = values.get("recruitmentRoleIndex");
    const role = roleIndex === "general" ? null : recruitmentRoles[Number(roleIndex)];
    if (!team || !applicant || (roleIndex !== "general" && !role)) {
      showToast("지원 요청에 필요한 팀, 모집 분야 또는 개인 프로필을 확인할 수 없어요.");
      return;
    }
    const request = {
      id: `${Date.now()}-${team.id}-${applicant.id}`,
      kind: "team-application",
      profileId: team.id,
      profileName: team.name,
      applicantProfileId: applicant.id,
      applicantProfileName: applicant.name,
      recruitmentRoleTitle: role?.title || "",
      recruitmentRoleLocation: role?.locationCondition || "",
      subject: `${team.name} 팀 지원 요청${role ? ` · ${role.title}` : ""}`,
      message: String(values.get("message")).trim(),
      status: "pending",
      isRead: false,
      createdAt: new Date().toISOString()
    };
    try {
      const savedRequests = JSON.parse(localStorage.getItem("profileHubRequests") || "[]");
      if (!Array.isArray(savedRequests)) throw new TypeError("Saved request list is not an array");
      savedRequests.push(request);
      localStorage.setItem("profileHubRequests", JSON.stringify(savedRequests));
    } catch (error) {
      console.error("Could not save the team application.", error);
      showToast("팀 지원 요청을 저장하지 못했어요. 브라우저 저장 공간을 확인해주세요.");
      return;
    }
    updateArchiveBadge();
    closeModal();
    showToast(`${team.name}에 보낼 지원 요청을 이 브라우저에 저장했어요.`);
    return;
  }
  if (event.target.id !== "requestForm") return;
  event.preventDefault();
  if (!event.target.reportValidity()) return;
  const form = event.target;
  const values = new FormData(form);
  if (form.dataset.formMode === "project") {
    showProjectMatches({
      category: values.get("category"),
      subject: values.get("subject").trim(),
      message: values.get("message").trim(),
      budget: values.get("budget"),
    });
    return;
  }
  if (form.dataset.formMode === "signup") {
    if (!createProfileFromSignup(form)) return;
    closeModal();
    renderProfiles();
    renderRoute();
    if (pendingTeamApplicationProfileId !== null) {
      const team = profiles.find((item) => item.id === pendingTeamApplicationProfileId);
      pendingTeamApplicationProfileId = null;
      if (team) openTeamApplication(team);
    }
    showToast("프로필이 이 브라우저에 추가됐어요.");
    return;
  }
  const profile = profiles.find((item) => item.id === Number(form.dataset.profileId));
  if (!profile) {
    showToast("요청할 프로필을 찾지 못했어요. 새로고침 후 다시 시도해주세요.");
    return;
  }
  if (saveProjectRequest(profile, {
    subject: values.get("subject").trim(),
    message: values.get("message").trim(),
    budget: values.get("budget") || ""
  }, form.dataset.formMode)) {
    closeModal();
    window.location.hash = "inbox";
  }
});
modalContent.addEventListener("change", (event) => {
  if (!["signupProfileType", "signupRecruitmentStatus"].includes(event.target.id) &&
      event.target.name !== "recruiting") return;
  const isTeam = event.target.value === "team";
  const form = event.target.form;
  if (event.target.id === "signupProfileType") {
    const memberField = modalContent.querySelector("#signupMembersField");
    const recruitmentField = modalContent.querySelector("#signupRecruitmentField");
    memberField.hidden = !isTeam;
    recruitmentField.hidden = !isTeam;
    form.elements.members.disabled = !isTeam;
    form.elements.members.required = isTeam;
    modalContent.querySelector("#signupNameLabel").textContent = isTeam ? "팀 이름" : "이름 또는 활동명";
    modalContent.querySelector("#signupRoleLabel").textContent = isTeam ? "팀의 주요 역할" : "주로 하는 일";
    form.elements.name.placeholder = isTeam ? "예: 스튜디오 모노" : "어떻게 불리고 싶으세요?";
    form.elements.role.placeholder = isTeam ? "예: 브랜딩 · 그래픽 디자인 팀" : "예: 브랜드 디자이너, 영상 크리에이터";
  }
  syncRecruitmentRolesField(form);
});
["#heroJoinButton", "#joinButton", "#bottomJoinButton"].forEach((selector) => document.querySelector(selector).addEventListener("click", openSignup));
["#startProjectRequest", "#startProjectFromEmpty"].forEach((selector) => document.querySelector(selector).addEventListener("click", () => startNewRequest()));
document.querySelector("#marketButton").addEventListener("click", () => showToast("디지털 자산 마켓은 준비 중이에요. 조금만 기다려주세요!"));
document.querySelector("#loadMore").addEventListener("click", () => showToast("새로운 프로필이 계속 추가되고 있어요!"));
document.querySelector("#sortButton").addEventListener("click", () => showToast("현재 추천 프로필 순으로 보여드리고 있어요."));
document.querySelector("#loginButton").addEventListener("click", () => showToast("로그인 기능은 준비 중이에요."));
const notificationButton = document.querySelector("#notificationButton");
const notificationPanel = document.querySelector("#notificationPanel");
notificationButton.addEventListener("click", () => {
  const shouldOpen = notificationPanel.hidden;
  if (shouldOpen) renderNotificationPanel();
  notificationPanel.hidden = !shouldOpen;
  notificationButton.setAttribute("aria-expanded", String(shouldOpen));
});
document.addEventListener("click", (event) => {
  if (event.target.closest(".notification-anchor")) return;
  notificationPanel.hidden = true;
  notificationButton.setAttribute("aria-expanded", "false");
});
notificationPanel.addEventListener("click", (event) => {
  if (event.target.closest('a[href="#inbox"]')) {
    notificationPanel.hidden = true;
    notificationButton.setAttribute("aria-expanded", "false");
  }
});
document.querySelector("#navProjectRequest").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector("#menuToggle").setAttribute("aria-expanded", "false");
  startNewRequest();
});
document.querySelector("#menuToggle").addEventListener("click", (event) => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector("#menuToggle").setAttribute("aria-expanded", "false");
}));

loadUserProfiles();
restoreInterestState();
renderProfiles();
renderAssets();
window.addEventListener("hashchange", handleHashChange);
renderRoute();
updateBackButton();
updateActiveNav();
