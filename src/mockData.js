export const mockData = [
  // --- 2026년 11월 (React & 프론트엔드 집중) ---
  {
    id: 1,
    date: new Date("2026-11-29").getTime(),
    levelId: 2,
    content: `[React Router & 프로젝트 전체 설계]
[핵심 개념]
1. BrowserRouter와 Routes/Route: URL 경로에 따라 필요한 페이지 컴포넌트만 교체하는 SPA 라우팅 원리.
2. 동적 경로(useParams): /diary/:id 처럼 주소창에 실린 파라미터 값을 꺼내 특정 게시글을 조회하는 방식.

[트러블슈팅 / 주의 포인트]
- CSS 파일을 컴포넌트마다 쪼개지 않고 style.css 하나로 통합해 경로(import) 오류를 방지함.
- body에 align-items: center를 주면 긴 목록에서 상단이 잘리므로 flex-start로 정렬 기준을 잡아야 함.`,
  },
  {
    id: 2,
    date: new Date("2026-11-27").getTime(),
    levelId: 4,
    content: `[React 상태 관리 심화: useReducer와 Context API]
[핵심 개념]
1. useReducer: 컴포넌트 외부의 reducer 함수로 상태 변화(CREATE, UPDATE, DELETE) 로직을 분리해 관리.
2. Context API: Props Drilling 없이 컴포넌트 트리 전체에 데이터와 함수를 직접 공급하는 구조.

[트러블슈팅 / 주의 포인트]
- useContext는 반드시 컴포넌트 함수 내부 최상단에서 호출해야 함 (Hook 규칙).
- 새 항목 추가 시 날짜를 getTime() 타임스탬프 숫자로 변환해 전달해야 Invalid Date가 발생하지 않음.`,
  },
  {
    id: 3,
    date: new Date("2026-11-26").getTime(),
    levelId: 3,
    content: `[React 기본기: 컴포넌트, Props, useState & 로컬 스토리지]
[핵심 개념]
1. 컴포넌트 설계: UI를 기능 단위(Header, Editor, List, Item)로 쪼개고 첫 글자는 반드시 대문자(PascalCase)로 작성.
2. useState와 불변성: 기존 배열을 직접 수정하지 않고 map, filter, 스프레드 연산자(...)로 새 배열을 만들어 상태 갱신.

[트러블슈팅 / 주의 포인트]
- Windows 터미널 기본값이 PowerShell이면 스크립트 실행 권한 오류가 나므로 cmd(명령 프롬프트)로 전환해 실행.
- onChange 같은 이벤트 핸들러 철자(ocChange 오타)와 파일명 대소문자 정확히 일치시키기.`,
  },
  {
    id: 4,
    date: new Date("2026-11-20").getTime(),
    levelId: 2,
    content: `[JavaScript ES6 핵심 문법 & 비동기 처리]
[핵심 개념]
1. 구조 분해 할당과 스프레드 연산자: 객체와 배열에서 필요한 속성만 간결하게 꺼내 Props로 전달하는 기법.
2. 배열 고차 함수(map, filter, find): React에서 리스트 렌더링과 검색 필터링을 구현할 때 필수적인 메서드.

[트러블슈팅 / 주의 포인트]
- 검색어 필터링 시 대상 문자열이 undefined일 때 toLowerCase()를 호출하면 런타임 에러가 나므로 방어 코드 필요.`,
  },

  // --- 2026년 11월 초~중순 (Spring Boot, JPA, Security) ---
  {
    id: 5,
    date: new Date("2026-11-16").getTime(),
    levelId: 4,
    content: `[Spring Boot 게시판 심화: 페이지네이션 & Spring Security]
[핵심 개념]
1. Pageable과 PageRequest: 대량의 게시글 데이터를 페이지 단위로 끊어 조회하는 JPA 페이징 처리.
2. Spring Security 인증/인가: SecurityConfig에서 URL별 접근 권한을 제어하고 비밀번호를 암호화해 저장.

[트러블슈팅 / 주의 포인트]
- 인증 객체(Principal) import 시 다른 패키지의 Principle 클래스를 잘못 불러오면 ClassNotFoundException 발생.`,
  },
  {
    id: 6,
    date: new Date("2026-11-06").getTime(),
    levelId: 3,
    content: `[Spring Boot MVC 패턴 & JPA 엔티티 설계]
[핵심 개념]
1. 계층형 아키텍처: Controller(요청 수신) - Service(비즈니스 로직) - Repository(DB 접근)의 역할 분리.
2. JPA Entity 매핑: @Entity와 @GeneratedValue(strategy = GenerationType.IDENTITY)로 테이블과 객체 연결.

[트러블슈팅 / 주의 포인트]
- application.properties의 DB 접속 URL, 계정 비밀번호 오타 및 8080 포트 중복 점유 여부 확인 필수.`,
  },

  // --- 2026년 10월 (MySQL & Oracle DB, JDBC, JSP/Servlet) ---
  {
    id: 7,
    date: new Date("2026-10-23").getTime(),
    levelId: 3,
    content: `[JSP / Servlet 웹 동작 원리와 Apache Tomcat 연동]
[핵심 개념]
1. Request와 Response: 클라이언트의 HTTP 요청 파라미터를 받아 처리하고 동적 HTML로 응답하는 서블릿 생명주기.
2. MVC 모델2 패턴: 서블릿이 컨트롤러 역할을 맡고 JSP가 화면 출력만 담당하도록 분리.

[트러블슈팅 / 주의 포인트]
- 정적 CSS/JS 파일 경로가 맞지 않아 404 에러가 날 때는 컨텍스트 경로(Context Path) 기준 상대 경로 점검.`,
  },
  {
    id: 8,
    date: new Date("2026-10-12").getTime(),
    levelId: 2,
    content: `[관계형 데이터베이스 설계(MySQL & Oracle)와 SQL 쿼리]
[핵심 개념]
1. 기본키(PK)와 외래키(FK): 테이블 간 1:N 관계를 정의하고 데이터 무결성을 보장하는 제약조건.
2. JOIN과 집계 함수: 여러 테이블에 나뉜 데이터를 하나로 결합하고 GROUP BY로 통계 데이터 추출.

[트러블슈팅 / 주의 포인트]
- UPDATE나 DELETE 문 실행 전 반드시 SELECT 문으로 WHERE 조건절 대상 행을 먼저 검증하는 습관 들이기.`,
  },

  // --- 2026년 9월 21일 개강 ~ 9월 말 (Java 기초 & 객체지향) ---
  {
    id: 9,
    date: new Date("2026-09-28").getTime(),
    levelId: 3,
    content: `[Java 객체지향 프로그래밍(OOP): 상속, 다형성, 인터페이스]
[핵심 개념]
1. 클래스와 인스턴스: 설계도(Class)로부터 실제 메모리에 생성된 객체(Instance)를 다루는 방법.
2. 인터페이스와 다형성: 공통 규약(Interface)을 정의해 구현체를 유연하게 교체할 수 있는 확장성 확보.

[트러블슈팅 / 주의 포인트]
- NullPointerException 방지를 위해 객체 참조 변수가 초기화되었는지 항상 먼저 확인.`,
  },
  {
    id: 10,
    date: new Date("2026-09-21").getTime(),
    levelId: 1,
    content: `[풀스택 웹앱 개발자 과정 개강 & Java 기초 문법 시작]
[핵심 개념]
1. 개발 환경 구축: JDK 설치, 환경 변수(PATH) 설정 및 IDE(Eclipse) 작업 공간 세팅.
2. 변수, 자료형, 제어문: 기본형과 참조형 타입의 차이 이해 및 조건문(if/switch), 반복문(for/while) 실습.

[트러블슈팅 / 주의 포인트]
- 세미콜론(;) 누락과 중괄호({ }) 짝 불일치로 인한 컴파일 에러를 IDE 경고 표시로 즉시 잡는 연습.`,
  },
];