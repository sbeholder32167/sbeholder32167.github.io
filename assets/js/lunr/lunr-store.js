var store = [{
        "title": "Lab 소개",
        "excerpt":"이 카테고리는 실무에 이용할 수준이 아닌, 아이디어 수준의 저작물 또는 실무 포트폴리오에 사용되는 모듈 제작등의 소개에 사용됩니다. 제가 관심있는 분야에 대한 기술들이 사용될 예정입니다. 현재 관심있는 기술은 두가지가 있습니다. 바로 JNI와 LLM입니다. JNI의 경우, Android NDK Beginners Guide 등의 관련 도서를 접하고 예제 코드를 Cmake로 바꿔 빌드해가며 지속적으로 관심을 가졌던...","categories": [],
        "tags": [],
        "url": "/labs/2026-08-29-lab-test/",
        "teaser": null
      },{
        "title": "JNI 서비스",
        "excerpt":"JNI 서비스를 제공하기로 했습니다 앞서 포스트에서는 Java와 C/C++간의 연동 기술인 JNI를 Lab용 포트폴리오 기술로 언급했습니다. 하지만, 이 기술 또한 서비스로 제공하기 용이하다고 판단되어, 이에대한 서비스를 구상하고 진행하려 합니다. 포트폴리오 Lab 기술로만 남겨두기에는 아깝다는 생각입니다. 이전 포스트에서 언급드렸듯이, 연동 모듈에 대한 레퍼런스를 보유하고 있는 상황이며, 지속적으로 관심가진 분야이기에 서비스 대응에도 문제가...","categories": [],
        "tags": [],
        "url": "/labs/2026-11-19-lab/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 소개",
        "excerpt":"Spring Security OAuth2 Client를 적용하기 어렵다고 Keycloak 연동을 포기하지 마세요 제목 그대로 OIDC (Open ID Connect) 연동을 위한 Client용 Template Code입니다. Keycloak, Google과 같은 IDP (Identity Provider)에 Legacy Spring 또는 Legacy 전자정부 Framework Application을 연동할수 있게 해주는 Template Code입니다. 기존 인증 체계에 대한 영향과 기존 코드에 대한 침습을 최소화하고자, Template...","categories": [],
        "tags": [],
        "url": "/products/oidc_template_code/2026-08-30-product-oidc-template-code-client/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 개선사항",
        "excerpt":"코드 개선 사항(2026-09-06) 안녕하세요. 코드 개선에 따른 변경사항을 알려드립니다. 이용 시 참조하시기 바랍니다. 변경 사항 1. Discovery URI를 이용하여 OIDC 인증에 사용되는 각종 Endpoint를 읽어 동작하도록 개선된 Class를 제작하였습니다. OIDCConfig Class 대신, KeycloakConfig, GoogleConfig, NaverConfig를 사용하실 수 있습니다. 기존 OIDCConfig처럼 각종 Endpoint를 수동으로 입력한 Bean을 사용하셔도 무방합니다. 사용 편의성 측면의...","categories": [],
        "tags": [],
        "url": "/products/oidc_template_code/2026-09-06-product-oidc-template-code-client/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 개선사항",
        "excerpt":"코드 개선 사항(2026-10-10) 안녕하세요. 코드 개선에 따른 변경사항을 알려드립니다. 이용 시 참조하시기 바랍니다. 변경 사항 1. Kakao 소셜 로그인 Provider를 작성하였습니다. 카카오 디벨로퍼스에서 앱을 등록하고, Redirect URI 및 Logout URI등을 설정하신 후, 로그인을 하실 수 있습니다. Google / Naver Provider를 적용할 때와 마찬가지로, OIDCConfig, OIDCProvider, ClientAuthConvertAdapter 구현 Class만 바꾸면 Kakao...","categories": [],
        "tags": [],
        "url": "/products/oidc_template_code/2026-10-10-product-oidc-template-code-client/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 개선사항",
        "excerpt":"코드 개선 사항 (2026-10-11) 안녕하세요. 코드 개선에 따른 변경사항을 알려드립니다. 이용 시 참조하시기 바랍니다. 변경 사항 1. Access Token 검증 로직을 추가하였습니다. ID Token은 Google, Naver, Kakao 모두 Keycloak과 마찬가지로 JWT 를 사용하고 있습니다. 그래서 검증 로직도 동일하게 적용할수 있었습니다. 그러나, Access Token의 경우, Google, Naver, Kakao 모두 Opaque Token을...","categories": [],
        "tags": [],
        "url": "/products/oidc_template_code/2026-10-11-product-oidc-template-code-client/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 개선사항",
        "excerpt":"코드 개선 사항 (2026-12-02) 안녕하세요. 코드 개선에 따른 변경사항을 알려드립니다. 이용 시 참조하시기 바랍니다. 변경 사항 1. Adapter Interface의 구조를 변경하였습니다. Client 패키지와 Authz 패키지에서 사용되는 Interface가 모두 adapter 패키지 하나에 있었습니다. Client 패키지와 Authz 패키지를 완전히 분리하면서 관련 Adapter Interface도 분리되었습니다. Interface의 구조가 변경되어 이를 구현한 구현체 Class에서 import...","categories": [],
        "tags": [],
        "url": "/products/oidc_template_code/2026-12-02-product-oidc-template-code-client/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 개선사항",
        "excerpt":"코드 개선 사항 (2026-12-16) 안녕하세요. 코드 개선에 따른 변경사항을 알려드립니다. 이용 시 참조하시기 바랍니다. 변경 사항 1. XML 설정 분량을 대폭 줄였습니다. 현재까지 사용되던 XML 설정 내역 중, 사용자 커스터마이징 Bean 정의를 제외한 Core Bean들은 Java 설정 파일로 분리했습니다. 적용 시 '추가적으로 세션 확인을 제외할 URI 리스트','추상 인터페이스 구현체 5종'...","categories": [],
        "tags": [],
        "url": "/products/oidc_template_code/2026-12-17-product-oidc-template-code-client/",
        "teaser": null
      },{
        "title": "Github Pages를 오픈했습니다",
        "excerpt":"Github Pages도 처음이고, Jekyll도 처음이다 보니 엉성한 부분이 많습니다 하지만 지금까지 누구나 쉽게 사용할수 있었던 채널들보다는 달리 새로운 방법을 이용하고 싶었습니다 다른 사람들과 뭔가 차별점도 보이고 싶었습니다 이렇게 작성하고 보니 용도 측면에서는 만족스럽습니다 약간 까다롭다는 생각도 들지만 오히려 각 페이지에 대한 커스터마이징의 한계가 거의 없으니, 자유로움 측면에서는 포털 사이트 블로그들에...","categories": [],
        "tags": [],
        "url": "/posts/2026-08-30-posts-test/",
        "teaser": null
      },{
        "title": "인가 기능을 이용한 RBAC",
        "excerpt":"위 제목의 이름으로 시연 영상을 준비중입니다. 제목 그대로, 이전의 Code 구현을 이용하여 Keycloak Role에 따라 Client의 권한을 지정하고 동작시키는 방식이 아니고, Keycloak의 인가 기능 중 역할 기반 정책(Role Based Policy)만을 이용하여 접근을 통제하는 방식입니다. Client(Legacy Application)의 권한을 고려하지 않고, 어떤 Resource에 접근하려는 사용자가 접근하기에 충분한 Role을 보유하고 있는지를 보고 접근...","categories": [],
        "tags": [],
        "url": "/posts/2026-09-14-posts-progress/",
        "teaser": null
      },{
        "title": "인가 기능을 이용한 RBAC 영상",
        "excerpt":"Keycloak의 인가 기능을 이용한 Legacy 전자정부 프레임워크 실행환경 통합예제 RBAC 연동 시연 영상 영상 녹화한지 일주일이 지난 어제야 업로드를 완료했습니다. 더 보기 설명란에도 약간 언급했습니다만, 제가 작성한 OIDC Template Code-Authz는 Keycloak-policy-enforcer와 기능이 매우 유사합니다. 누가보면 오픈소스 코드 긁어다가 약간 수정하여 만든줄 알수도 있겠다 싶었습니다. 하지만 저는 지금까지 Keycloak-policy-enforcer 패키지를 사용해본...","categories": [],
        "tags": [],
        "url": "/posts/2026-10-01-posts-progress/",
        "teaser": null
      },{
        "title": "Scope에 대한 고민",
        "excerpt":"얼마전에 업로드한 \"Keycloak 인가 기능을 이용한 RBAC\" 시연 영상에서는, Resource만을 대상으로 인가 기능을 시연했습니다. Resource에 연결된 Scope에 대해서는 시연을 하지 않았습니다. Scope를 쓸줄 몰라서 쓰지 않았다기 보다는, Scope를 어떻게 적용해야 인가 기능을 제공함에 있어서 가장 적절한지를 판단하지 못했습니다. 아래의 예시를 들어 설명드릴까 합니다. 첫번째로, Resource와 그에 따른 기능들을 Scope로 연결하고...","categories": [],
        "tags": [],
        "url": "/posts/2026-10-05-posts-discuss_scopes/",
        "teaser": null
      },{
        "title": "Keycloak 인가 기능을 이용한 심층 방어?",
        "excerpt":"제목만 보면 매우 거창하게 생각될수 있습니다. 하지만, 한번의 사용자 요청에 \"인가 질의가 여러번 진행되고 여러번 검증된다\"고 해석할수 있습니다. RPT Cache는 필수적이 되겠네요. 현재 \"Keycloak 인가 기능을 이용한 Scope 기반 접근 제어\" 시연 영상을 준비하고 있습니다. 원래는 ABAC에 대한 시연 영상을 생각했었습니다만, Scope의 사용 시연이 더 먼저라고 생각됩니다. 이 Scope와, 각...","categories": [],
        "tags": [],
        "url": "/posts/2026-10-12-posts-progres/",
        "teaser": null
      },{
        "title": "'다중 인가 검증' 시연 영상",
        "excerpt":"Keycloak을 이용한 Legacy 전자정부 프레임워크 애플리케이션의 '다중 인가 검증' 시연 영상 이번 영상에서는 이전 포스트들에서 언급한 바와 같이 Scope 기반의 Permission이 사용되었습니다. Scope 기반의 접근제어 또는 Resource-Scope를 이용한 접근 통제 라고 보시면 되겠습니다. Permission 안에 Resource와 Scope가 모두 적용되니까요. 이전 포스트에 언급되었던 내용보다 약간 기능을 추가한후 시연 영상을 녹화하게 되었습니다....","categories": [],
        "tags": [],
        "url": "/posts/2026-10-31-posts-progress/",
        "teaser": null
      },{
        "title": "왜 최신 Keycloak을 적용하려 하세요?",
        "excerpt":"오래된 구형 애플리케이션에 왜 최신 Keycloak을 연동하려 하시나요? 원론적인 질문입니다만, 여기서부터 시작을 해야할 것 같습니다. 생각해보면, 굳이 레거시 애플리케이션에 최신의 Keycloak을 연동할 이유가 있을지요? 잘 동작하는 애플리케이션을 건드려 이슈 만들일은 없어야 하겠지요. OIDC Template code를 만들고 보니, 용도가 그리 크지 않다는 생각이 들었습니다. 뭐하러 레거시 애플리케이션과 최신 Keycloak을 연동할까 하는...","categories": [],
        "tags": [],
        "url": "/posts/2026-11-05-posts-discuss/",
        "teaser": null
      },{
        "title": "Secret Note App 무료화",
        "excerpt":"광고 없이 완전 무료화로 전환하였습니다. Secret Note 오늘은 제 첫 앱인 Secret Note의 무료화 업데이트에 관련하여 포스트를 올립니다. 원래 무료 앱으로 기획하고 출시했지만, 약간의 수익도 추구했습니다. 비밀번호를 관리하는 앱에 무슨 광고 수익이냐 의문을 가지실 수도 있겠지만, 안전한 보관과 그 보관을 위한 동작에 따른 수고비(?) 정도로 생각되었으면 합니다. 기획 자체도, 일반적으로...","categories": [],
        "tags": [],
        "url": "/posts/2026-11-13-posts-discuss_secretnote/",
        "teaser": null
      },{
        "title": "Resource Server Template Code 백지화",
        "excerpt":"Legacy Resource Server를 위한 템플릿 코드는 만들지 않기로 결정했습니다. OIDC Template Code Client를 제작하고 Keycloak의 FGA(Fine-grained Authorization)을 연동하는 Authz 패키지까지 제작한 후, Resource Server를 위한 템플릿 코드를 작성하려 했습니다. 하지만, 그 코드의 개발은 착수하지 않는것이 좋다고 생각되었습니다. 용도가 없어 사용되지 않을거라는 예상 때문입니다. 레거시 애플리케이션(Spring / 전자정부)을 최신 Keycloak에 연동할...","categories": [],
        "tags": [],
        "url": "/posts/2026-12-02-posts-discuss/",
        "teaser": null
      },{
        "title": "OIDC Template Code-Client 개선",
        "excerpt":"오랫만에 OIDC Template Code 개선 소식을 올립니다. 안녕하세요. OIDC Template Code-Client에 대한 개선 사항에 대한 후기(?)입니다. 이전 포스트에서 알려드린 대로, 지속적으로 Keycloak 관련 각 기능이나 SPI등의 숙지 및 PoC를 진행중에 있습니다. 그러면서 문득, 템플릿 코드가 과연 사용자 입장에서 사용하기 용이할까? 라는 생각이 들었습니다. 저도 다른 프로젝트 참여 시 타사의 솔루션이나...","categories": [],
        "tags": [],
        "url": "/posts/2026-12-17-posts-progress/",
        "teaser": null
      },{
        "title": "Secret Note 소개",
        "excerpt":"사용하시는 패스워드가 너무많아 자꾸 잊어버리거나 기억하기 힘들어서 두통으로 고생하신다면, 이 앱이 해결책이 될수 있습니다. Secret Note 다양한 서비스를 이용하기 위해, 다양한 사이트에 인증을 해야하고, 그로 인하여 수많은 패스워드들을 사용하기위해 기억해야 하는 시대입니다. 이런 문제로 인하여 많은 사람들은 동일하거나 비슷한 패턴을 가진 패스워드들을 여러 사이트에 걸쳐 사용하고 있기도 하구요, 특정 메모장등에...","categories": [],
        "tags": [],
        "url": "/products/secret_note/2026-08-29-product-secretnote/",
        "teaser": null
      }]
