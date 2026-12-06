# 비타민.kr

과학적 근거 기반 비타민·영양소 정보 + 아이허브 제품 성분 분석 사이트

## 구조

```
content/
├── vitamins/       # 교육 글
├── ingredients/    # 성분 심층 분석
└── products/       # 아이허브 제품 분석
admin/              # Decap CMS 관리자 페이지
```

## 관리자 페이지

- `/admin` 경로에서 글과 제품을 추가/수정할 수 있습니다.
- Netlify Identity + Git Gateway로 인증합니다.

## 배포 (GitHub + Netlify)

1. 이 폴더를 GitHub 저장소에 푸시
2. Netlify에서 새 사이트 생성 → GitHub 저장소 연결
3. Build command: (정적 사이트 생성기에 따라 설정, 예: `npm run build`)
4. Publish directory: `public` 또는 빌드 결과 폴더
5. Netlify Identity 활성화 → Git Gateway 활성화
6. `/admin`에서 로그인 후 콘텐츠 관리

## 샘플 콘텐츠

- 비타민 D 교육 글
- 비타민 D3 성분 분석
- Now Foods 비타민 D3 제품 분석

디자인 톤: 깔끔한 그린, 신뢰감 있는 세련된 UI (업로드하신 이미지 참고)
