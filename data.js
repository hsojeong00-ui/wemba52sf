/* ============================================================================
   WEMBA 52 SF · 코호트 생존 대시보드 데이터
   ----------------------------------------------------------------------------
   Term 2 (Fall 2026) · 구성 개편판 · 2026-08-23
   · 섹션 순서 = 다음 수업 준비 → 다가오는 일정(다음 수업 주말까지 + 더 보기) → 수업 일정표 → 강의 정보 → Block Week → 자료 맵 → 디너
   · What's New 는 메인에서 빼고 '업데이트 내역'(changelog)에만 둡니다
   · 모든 시각은 PT 기준. Canvas 가 ET·UTC 로 보여주는 값은 PT 로 환산해 적었습니다
   · 3언어 필수: kr / en / cn  (하나라도 빠지면 그 언어에서 빈칸)
   · 수정할 때 meta.lastUpdated 를 반드시 함께 바꾸세요
   · prep.until(YYYY-MM-DD)이 지나면 '다음 수업 준비'가 자동으로 숨겨집니다 — 새 카드를 넣을 때 until 도 함께 바꾸세요
   - blockWeekDetail(배열): 맨 아래 접이식 블록(블록위크 수강자용). 항목을 지우거나 키를 통째로 지우면 블록이 사라집니다. 시각은 적힌 글자 그대로 표시됩니다
   - blockWeekGuide(객체): Block Week 칸 맨 위 접이식 설명(블록위크 일반 안내). 키를 지우면 사라집니다
   ========================================================================== */

const DATA = {
  "meta": {
    "cohort": "WEMBA 52",
    "lastUpdated": "2026-11-29",
    "author": "Sally",
    "tzLabel": "PT",
    "cheerOverride": {
      "date": "",
      "sub": {
        "kr": "",
        "en": "",
        "cn": ""
      }
    }
  },
  "prep": {
    "window": {
      "kr": "12/4(금)–5(토) 수업 주말",
      "en": "Fri Dec 4 – Sat Dec 5 class weekend",
      "cn": "12/4(周五)–5(周六)上课周末"
    },
    "until": "2026-12-05",
    "note": {
      "kr": "🗓 **12/4–5 학교 시간표가 나왔어요**(11/24 게시, 아래 카드와 일정표에 반영). 그 전 마감: **11/29(일) 23:59 FNCE Quiz #4**, **12/2(수) 12:00 5월 블록위크 재신청**, **12/3(목) 23:59 STAT Quiz 5** / 💻 12/4 FNCE 기말은 내 노트북의 LockDown Browser 로 보니 **미리 설치하고 열리는지 점검**해 두세요",
      "en": "🗓 **The Dec 4–5 school schedule is out** (posted Nov 24; reflected in the cards and timetable below). Due before then: **FNCE Quiz #4 Sun Nov 29, 11:59 PM**, **May block week re-registration Wed Dec 2, 12:00 noon**, **STAT Quiz 5 Thu Dec 3, 11:59 PM** / 💻 the Dec 4 FNCE final runs in LockDown Browser on your own laptop, so **install it and check that it opens ahead of time**",
      "cn": "🗓 **12/4–5 学校课表已公布**(11/24 发布,已反映在下方卡片和课表中)。在此之前的截止:**11/29(周日)23:59 FNCE Quiz #4**、**12/2(周三)12:00 5 月 Block Week 重新报名**、**12/3(周四)23:59 STAT Quiz 5** / 💻 12/4 FNCE 期末在自己笔记本的 LockDown Browser 上考,请**提前安装并确认能打开**"
    },
    "cards": [
      {
        "course": "FNCE",
        "color": "#0b051d",
        "when": {
          "kr": "12/4(금) 기말 9:30–11:30, Quiz #4 11/29(일)",
          "en": "Fri Dec 4 final, 9:30–11:30 AM; Quiz #4 Sun Nov 29",
          "cn": "12/4(周五)期末 9:30–11:30,Quiz #4 11/29(周日)"
        },
        "badge": {
          "kr": "기말",
          "en": "Final",
          "cn": "期末"
        },
        "lines": [
          {
            "icon": "📝",
            "text": {
              "kr": "**기말 12/4(금) 9:30–11:30 AM**, 강의실은 성(last name) 기준 **A–N Room 660, P–S Room 612, T–Z Room 615**, 전 범위(후반부 비중 약간 큼), 객관식 30–40개와 에세이 1–2개, Canvas + LockDown 이라 노트북 필수",
              "en": "**Final Fri Dec 4, 9:30–11:30 AM**; rooms by last name **A–N Room 660, P–S Room 612, T–Z Room 615**; cumulative (slightly heavier on the second half), 30–40 multiple-choice and 1–2 essays, on Canvas + LockDown so bring a laptop",
              "cn": "**期末 12/4(周五)上午 9:30–11:30**,按姓氏分教室 **A–N Room 660,P–S Room 612,T–Z Room 615**,全范围(后半部分比重略大),30–40 道选择题与 1–2 道论述题,Canvas + LockDown,须带笔记本电脑"
            }
          },
          {
            "icon": "✍️",
            "text": {
              "kr": "**손글씨 단면 노트 1장**(올해부터 양면 불가), 기본 계산기 허용, 휴대폰 금지",
              "en": "**One single-sided handwritten sheet** (no double-sided from this year), basic calculator allowed, no phones",
              "cn": "**单面手写笔记一张**(今年起不可双面),可用基本计算器,禁止手机"
            }
          },
          {
            "icon": "🗂",
            "text": {
              "kr": "**연습**: Files 의 **Final Practice 와 답안(11/7)**, Q3 문제와 답안(11/9) / **복습 녹화**: Canvas ▸ Class Recordings",
              "en": "**Practice**: **Final Practice and answers (Nov 7)** and Q3 questions and answers (Nov 9) in Files / **recordings for review**: Canvas ▸ Class Recordings",
              "cn": "**练习**:Files 里的 **Final Practice 与答案(11/7)**、Q3 题目与答案(11/9)/ **复习录像**:Canvas ▸ Class Recordings"
            }
          },
          {
            "icon": "🎤",
            "text": {
              "kr": "**기말 직후 게스트 스피커**: 12/4(금) 12:00–12:45 PM, Room 660, Nicolas Bossut(Chevron VP), 12:00 까지 착석",
              "en": "**Guest speaker right after the final**: Fri Dec 4, 12:00–12:45 PM, Room 660, Nicolas Bossut (VP, Chevron); be seated by 12:00",
              "cn": "**期末后的嘉宾分享**:12/4(周五)12:00–12:45,Room 660,Nicolas Bossut(Chevron 副总裁),12:00 前入座"
            }
          },
          {
            "icon": "⏰",
            "text": {
              "kr": "**Quiz #4 11/29(일) 23:59 PT**(11/7 16:01 열림), 국제무역과 금융, 정부와 거시경제, 시도 3회 중 최고점",
              "en": "**Quiz #4 due Sun Nov 29, 11:59 PM PT** (open since Nov 7, 4:01 PM): international trade and finance, government and the macroeconomy, best of 3 attempts",
              "cn": "**Quiz #4 11/29(周日)23:59 PT 截止**(11/7 16:01 已开放),国际贸易与金融、政府与宏观经济,3 次尝试取最高分"
            }
          },
          {
            "icon": "🔗",
            "text": {
              "kr": "<a href=\"#course-FNCE\">강의 정보 › FNCE 상세 ↓</a>, <a href=\"https://canvas.upenn.edu/courses/1937214\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "en": "<a href=\"#course-FNCE\">Course info › FNCE details ↓</a>, <a href=\"https://canvas.upenn.edu/courses/1937214\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "cn": "<a href=\"#course-FNCE\">课程信息 › FNCE 详情 ↓</a>,<a href=\"https://canvas.upenn.edu/courses/1937214\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>"
            }
          }
        ]
      },
      {
        "course": "FNCE",
        "color": "#0b051d",
        "when": {
          "kr": "12/5(토) Fed Challenge 발표, Room 615",
          "en": "Sat Dec 5 Fed Challenge, Room 615",
          "cn": "12/5(周六)Fed Challenge 展示,Room 615"
        },
        "badge": {
          "kr": "발표",
          "en": "Presentation",
          "cn": "展示"
        },
        "lines": [
          {
            "icon": "🕘",
            "text": {
              "kr": "**각 섹션의 FNCE 세션 안에서 발표, Room 615**: 오전 세션 9:00–11:15(Section 1 시간대), 오후 세션 1:30–3:15(Section 2 시간대), 팀별 시각은 **Canvas FNCE 홈의 배정표**",
              "en": "**Presentations run inside each section's FNCE session, Room 615**: morning session 9:00–11:15 AM (Section 1's slot), afternoon session 1:30–3:15 PM (Section 2's slot); your team's time is in the **table on the FNCE Canvas home page**",
              "cn": "**在各班的 FNCE 时段内展示,Room 615**:上午场 9:00–11:15(Section 1 时段),下午场 1:30–3:15(Section 2 时段),各组时间见 **FNCE Canvas 首页的安排表**"
            }
          },
          {
            "icon": "🔀",
            "text": {
              "kr": "**다른 섹션 세션에 배정되면** 그 세션에서 발표하고, 그날 **MKTG 도 그 섹션과 함께** 들어요",
              "en": "**If your team is placed in the other section's session**, you present there and take **that day's MKTG with that section** too",
              "cn": "**被安排到另一班场次的话**,就在该场次展示,当天的 **MKTG 也和那个班一起上**"
            }
          },
          {
            "icon": "👥",
            "text": {
              "kr": "**팀원 전원 참석과 기여**가 필요하고, 교수는 발표자 1–2명을 권장",
              "en": "**Every member must attend and contribute**; the professor recommends 1–2 presenters",
              "cn": "**全体组员须出席并有所贡献**,教授建议 1–2 名主讲"
            }
          },
          {
            "icon": "📤",
            "text": {
              "kr": "슬라이드는 **12/5 9:00 AM PT 전** Canvas ▸ Assignments ▸ Fed Challenge Presentation Upload(팀 1명, 첫 장에 기관명과 팀원 이름)",
              "en": "Upload slides **before Dec 5, 9:00 AM PT** to Canvas ▸ Assignments ▸ Fed Challenge Presentation Upload (one member; institution and member names on the first slide)",
              "cn": "幻灯片须在 **12/5 上午 9:00 PT 前**上传至 Canvas ▸ Assignments ▸ Fed Challenge Presentation Upload(一名组员,首页写机构名与组员姓名)"
            }
          },
          {
            "icon": "🔗",
            "text": {
              "kr": "<a href=\"#course-FNCE\">강의 정보 › FNCE 상세 ↓</a>, <a href=\"https://canvas.upenn.edu/courses/1937214\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "en": "<a href=\"#course-FNCE\">Course info › FNCE details ↓</a>, <a href=\"https://canvas.upenn.edu/courses/1937214\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "cn": "<a href=\"#course-FNCE\">课程信息 › FNCE 详情 ↓</a>,<a href=\"https://canvas.upenn.edu/courses/1937214\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>"
            }
          }
        ]
      },
      {
        "course": "STAT",
        "color": "#8e8a99",
        "when": {
          "kr": "12/3(목) Quiz 5 → 12/4(금) Class 9",
          "en": "Thu Dec 3 Quiz 5 → Fri Dec 4 Class 9",
          "cn": "12/3(周四)Quiz 5 → 12/4(周五)Class 9"
        },
        "badge": {
          "kr": "퀴즈",
          "en": "Quiz",
          "cn": "测验"
        },
        "lines": [
          {
            "icon": "📝",
            "text": {
              "kr": "**Quiz 5: 열림, 12/3(목) 23:59 PT 마감**, 5점, 🤖 생성 AI 금지, 마지막 퀴즈",
              "en": "**Quiz 5: open now, due Thu Dec 3, 11:59 PM PT**, 5 pts, 🤖 no generative AI, the last quiz",
              "cn": "**Quiz 5:已开放,12/3(周四)23:59 PT 截止**,5 分,🤖 禁用生成式 AI,最后一次测验"
            }
          },
          {
            "icon": "📖",
            "text": {
              "kr": "**Class 9: 12/4(금) 1:00–4:00 PM, Room 660**, 두 섹션 함께, BAUR 6, 7장",
              "en": "**Class 9: Fri Dec 4, 1:00–4:00 PM, Room 660**, both sections together, BAUR ch. 6 and 7",
              "cn": "**Class 9:12/4(周五)下午 1:00–4:00,Room 660**,两个班一起,BAUR 第 6、7 章"
            }
          },
          {
            "icon": "🎯",
            "text": {
              "kr": "**기말 12/19(토)**(BAUR 자료만, 12/18 Class 10 복습), **HW4 12/23** 마감",
              "en": "**Final Sat Dec 19** (BAUR material only; Class 10 on Dec 18 is review), **HW4 due Dec 23**",
              "cn": "**期末 12/19(周六)**(只考 BAUR 内容,12/18 Class 10 复习),**HW4 12/23** 截止"
            }
          },
          {
            "icon": "🔗",
            "text": {
              "kr": "<a href=\"#course-STAT\">강의 정보 › STAT 상세 ↓</a>, <a href=\"https://canvas.upenn.edu/courses/1937512\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "en": "<a href=\"#course-STAT\">Course info › STAT details ↓</a>, <a href=\"https://canvas.upenn.edu/courses/1937512\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "cn": "<a href=\"#course-STAT\">课程信息 › STAT 详情 ↓</a>,<a href=\"https://canvas.upenn.edu/courses/1937512\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>"
            }
          }
        ]
      },
      {
        "course": "MKTG",
        "color": "#c8385f",
        "when": {
          "kr": "12/4(금) 4:15–7:15 PM S5–S6 → 12/5(토) S7–S8",
          "en": "Fri Dec 4, 4:15–7:15 PM S5–S6 → Sat Dec 5 S7–S8",
          "cn": "12/4(周五)下午 4:15–7:15 S5–S6 → 12/5(周六)S7–S8"
        },
        "badge": {
          "kr": "케이스",
          "en": "Case",
          "cn": "案例"
        },
        "lines": [
          {
            "icon": "🎮",
            "text": {
              "kr": "**12/4(금) 4:15–7:15 PM, Room 660, 두 섹션 함께**: S5 Go-to-Market 과 Pivot or Perish 시뮬레이션 소개, S6 가격(읽기 없음) / 시뮬레이션은 수업에서 소개한 뒤에 열리고 그 전에 낼 것은 없어요. 미리 읽을 것: Files 의 `Student Guide to Pivot or Perish_Updated.pdf`",
              "en": "**Fri Dec 4, 4:15–7:15 PM, Room 660, both sections together**: S5 Go-to-Market and the Pivot or Perish simulation intro, S6 Pricing (no reading) / the simulation opens only after it is introduced in class and nothing is due before then. To read ahead: `Student Guide to Pivot or Perish_Updated.pdf` in Files",
              "cn": "**12/4(周五)下午 4:15–7:15,Room 660,两个班一起**:S5 Go-to-Market 与 Pivot or Perish 模拟介绍,S6 定价(无阅读) / 模拟在课上介绍之后才开放,此前没有要交的内容。可提前阅读:Files 中的 `Student Guide to Pivot or Perish_Updated.pdf`"
            }
          },
          {
            "icon": "🧩",
            "text": {
              "kr": "**12/5(토) S7 Mountain Man Brewing 케이스, Room 612**: Section 1 은 1:30–3:00 PM, Section 2 는 10:00–11:30 AM / 수업에서 **팀마다 질문 1개**(Files 의 Mountain Man Questions, 본문은 Study.Net) / **S8 게스트 Advait Shinde 12:00–1:20 PM, Room 660, 두 섹션 함께**",
              "en": "**Sat Dec 5, S7 Mountain Man Brewing case, Room 612**: Section 1 at 1:30–3:00 PM, Section 2 at 10:00–11:30 AM / the professor asks **each team one question** in class (Mountain Man Questions in Files; the case is on Study.Net) / **S8 guest Advait Shinde, 12:00–1:20 PM, Room 660, both sections together**",
              "cn": "**12/5(周六)S7 Mountain Man Brewing 案例,Room 612**:Section 1 下午 1:30–3:00,Section 2 上午 10:00–11:30 / 课上**每组一个问题**(Files 中的 Mountain Man Questions,案例正文在 Study.Net) / **S8 嘉宾 Advait Shinde 12:00–1:20,Room 660,两个班一起**"
            }
          },
          {
            "icon": "📋",
            "text": {
              "kr": "**케이스 방식**: 팀이 한 장 Executive Preparation Brief 를 준비하지만 **걷지도 채점하지도 않아요** / 수업 중 **팀을 무작위로 지목**, 팀원 전원 같은 점수 / **수업 중 노트북, 폰, AI 금지**, 준비 때는 AI 허용",
              "en": "**Case format**: teams prepare a one-page Executive Preparation Brief, but it is **neither collected nor graded** / **teams are called at random** in class and everyone on the team gets the same score / **no laptops, phones or AI in class**; AI is fine for prep",
              "cn": "**案例方式**:每组准备一页 Executive Preparation Brief,但**不收也不评分** / 课上**随机点名小组**,全组同分 / **课上禁用笔记本电脑、手机与 AI**,准备时可以用 AI"
            }
          },
          {
            "icon": "🔗",
            "text": {
              "kr": "<a href=\"#course-MKTG\">강의 정보 › MKTG 상세 ↓</a>, <a href=\"https://canvas.upenn.edu/courses\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "en": "<a href=\"#course-MKTG\">Course info › MKTG details ↓</a>, <a href=\"https://canvas.upenn.edu/courses\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>",
              "cn": "<a href=\"#course-MKTG\">课程信息 › MKTG 详情 ↓</a>,<a href=\"https://canvas.upenn.edu/courses\" target=\"_blank\" rel=\"noopener\">Canvas ↗</a>"
            }
          }
        ]
      }
    ]
  },
  "notice": null,
  "changelog": [
    {
      "date": "2026-11-29",
      "items": [
        {
          "kr": "🧩 **맨 아래에 블록위크 수강자용 접이식 블록을 추가**: OIDD 6140 Innovation(11/30–12/3)의 일정표, 날짜별 마감, 알아 둘 것. 듣는 분만 펼쳐 보면 돼요 / STAT Quiz 5 는 열림(12/3 23:59 PT 마감)으로 표시",
          "en": "🧩 **New collapsible block at the bottom for block week students**: schedule, day-by-day deadlines and need-to-knows for OIDD 6140 Innovation (Nov 30 – Dec 3). Open it only if you are taking the course / STAT Quiz 5 now shows as open (due Dec 3, 11:59 PM PT)",
          "cn": "🧩 **页面最下方新增 Block Week 选课同学专用折叠区**:OIDD 6140 Innovation(11/30–12/3)的日程、每日截止和注意事项,只有选课同学需要展开 / STAT Quiz 5 改为已开放(12/3 23:59 PT 截止)"
        },
        {
          "kr": "❓ **Block Week 칸 맨 위에 \"블록위크가 뭔가요?\" 접이식 설명을 추가**: 블록위크의 뜻, 졸업 19.0 CU 와의 연결, 신청 흐름, P/F 와 전공 규칙 / OIDD 6140 블록을 Canvas 와 대조해 갱신: 과제별 개인과 팀 구분, 배점(100점), 팀 편성 방식, 블록위크 뒤 마감 없음",
          "en": "❓ **New collapsible explainer \"What is a block week?\" at the top of the Block Week section**: what it is, how it ties to the 19.0 CU needed to graduate, how sign-up works, Pass/Fail and major rules / OIDD 6140 block re-checked against Canvas: individual vs team for each assignment, points (100 in total), how teams form, nothing due after block week",
          "cn": "❓ **Block Week 栏目顶部新增折叠说明 \"Block Week 是什么?\"**:含义、与毕业所需 19.0 CU 的关系、报名流程、P/F 与专业规则 / OIDD 6140 区块已对照 Canvas 更新:各项作业的个人或团队、分值(共 100 分)、分组方式、Block Week 结束后没有截止事项"
        }
      ]
    },
    {
      "date": "2026-11-27",
      "items": [
        {
          "kr": "🗓 **12/4–5 학교 시간표 반영**(v2, 11/24 게시): 금 FNCE 기말 9:30–11:30(성 기준 강의실), 게스트 12:00 Room 660, STAT Class 9 1:00–4:00, MKTG S5–S6 4:15–7:15 / 토 섹션별 FNCE(Fed Challenge, Room 615)와 MKTG(Room 612), 게스트 12:00–1:20 Room 660. 준비 카드와 마감 목록의 🟡 표시를 확정값으로 바꿨습니다",
          "en": "🗓 **Dec 4–5 school schedule added** (v2, posted Nov 24): Fri FNCE final 9:30–11:30 (rooms by last name), guest speaker at 12:00 in Room 660, STAT Class 9 1:00–4:00, MKTG S5–S6 4:15–7:15 / Sat by section: FNCE (Fed Challenge, Room 615) and MKTG (Room 612), guest speaker 12:00–1:20 in Room 660. The 🟡 marks on the prep cards and deadlines are now confirmed values",
          "cn": "🗓 **已加入 12/4–5 学校课表**(v2,11/24 发布):周五 FNCE 期末 9:30–11:30(按姓氏分教室)、嘉宾 12:00 Room 660、STAT Class 9 1:00–4:00、MKTG S5–S6 4:15–7:15 / 周六按班:FNCE(Fed Challenge,Room 615)与 MKTG(Room 612),嘉宾 12:00–1:20 Room 660。准备卡片和截止列表中的 🟡 已改为确认值"
        },
        {
          "kr": "📝 **5월 블록위크 재신청 12/2(수) 12:00 PT**: 5월 과목이 바뀌어(Developing AI Products 폐강, MGMT 7730 신설) 양식이 다시 열렸고, 이전 양식의 5월 신청은 무효예요 / 봄 블록위크 Add/Drop 은 Course Match 에서 진행 중",
          "en": "📝 **May block week re-registration due Wed Dec 2, 12:00 noon PT**: the May courses changed (Developing AI Products dropped, MGMT 7730 added), the form reopened, and May requests on the previous form are disregarded / spring block week Add/Drop is under way in Course Match",
          "cn": "📝 **5 月 Block Week 重新报名 12/2(周三)12:00 PT 截止**:5 月课程有变动(Developing AI Products 取消,新增 MGMT 7730),报名表重新开放,旧表的 5 月申请作废 / 春季 Block Week 加退课正在 Course Match 进行"
        },
        {
          "kr": "🆕 **새 일정**: 12/4 12:00 FNCE 게스트 Nicolas Bossut, 12/12(토) 이후 SF 대형 프린터 사용 불가(PaperCut 에 미리 올리기), 12/19(토) 수업 뒤 Term 2 종강 파티",
          "en": "🆕 **New items**: FNCE guest speaker Nicolas Bossut on Dec 4 at 12:00, the large SF printers unavailable after Sat Dec 12 (load documents into PaperCut ahead of time), and the Term 2 end-of-term party after class on Sat Dec 19",
          "cn": "🆕 **新增日程**:12/4 12:00 FNCE 嘉宾 Nicolas Bossut、12/12(周六)之后 SF 大型打印机不能使用(请提前上传到 PaperCut)、12/19(周六)课后 Term 2 结课派对"
        },
        {
          "kr": "🧩 **MKTG**: Mountain Man 케이스는 12/5 수업에서 팀마다 질문 1개, 시뮬레이션은 12/4 소개 뒤에 열림, 보고서 마감은 교수 공지(12/17 자정)와 Canvas(12/17 6:00 PM PT)가 달라 🟡, 더 이른 Canvas 시각 기준으로 준비 / 기말은 Canvas 기준 12/19 9:30–11:30 🟡",
          "en": "🧩 **MKTG**: for the Mountain Man case each team gets one question in class on Dec 5; the simulation opens after the Dec 4 intro; the write-up due time differs between the professor's announcement (Dec 17 midnight) and Canvas (Dec 17, 6:00 PM PT) 🟡, so plan for the earlier Canvas time / the final is Dec 19, 9:30–11:30 per Canvas 🟡",
          "cn": "🧩 **MKTG**:Mountain Man 案例 12/5 课上每组一个问题,模拟在 12/4 介绍后开放,报告截止时间教授公告(12/17 午夜)与 Canvas(12/17 6:00 PM PT)不一致 🟡,请按较早的 Canvas 时间准备 / 期末依 Canvas 为 12/19 9:30–11:30 🟡"
        },
        {
          "kr": "📊 **STAT**: HW3 채점 공개, HW4 제출 템플릿 새 판(11/24), Pras Session 9 는 녹화로 대체, 다음 라이브는 12/1 기말 리뷰 / 🧹 지난 항목 정리: 11/16 봄 블록위크 지망, 11/27 블록위크 ADD, 추수감사절 안내",
          "en": "📊 **STAT**: HW3 graded, a new version of the HW4 submission template (Nov 24), Pras Session 9 is a recording, and the next live session is the final review on Dec 1 / 🧹 past items removed: Nov 16 spring block week preferences, Nov 27 block week ADD, the Thanksgiving note",
          "cn": "📊 **STAT**:HW3 成绩已公布,HW4 提交模板新版(11/24),Pras Session 9 改为录像,下一次直播是 12/1 的期末复习 / 🧹 清理过期内容:11/16 春季 Block Week 志愿、11/27 Block Week 加课、感恩节提示"
        }
      ]
    },
    {
      "date": "2026-11-14",
      "items": [
        {
          "kr": "🧹 **지난 일정 정리**: LGST 최종 페이퍼(11/3), FNCE Quiz #3, STAT Quiz 4, HW3, Fed Challenge 슬롯 신청(11/5), 11/6–7 주말 행사, Excel 웨비나, 동문 대담 2회를 내렸고, LGST 는 종강으로 바꿨습니다",
          "en": "🧹 **Past items removed**: the LGST final paper (Nov 3), FNCE Quiz #3, STAT Quiz 4 and HW3, Fed Challenge slot sign-up (Nov 5), the Nov 6–7 weekend events, the Excel webinar and two alumni talks; LGST is now marked complete",
          "cn": "🧹 **清理过期日程**:撤下 LGST 期末论文(11/3)、FNCE Quiz #3、STAT Quiz 4 与 HW3、Fed Challenge 时段报名(11/5)、11/6–7 周末活动、Excel 研讨会和两场校友对谈;LGST 改为已结课"
        },
        {
          "kr": "📖 **12/4–5 주말 준비 카드와 일정표 자리 표시**: FNCE 기말(🟡 9:30–11:30, 시간표로 재확인), Fed Challenge 세션(오전 9:00–11:15, 오후 1:30–3:15), STAT Class 9, MKTG S5–S8. 학교 시간표가 나오면 갱신합니다",
          "en": "📖 **Dec 4–5 prep cards and a placeholder timetable**: FNCE final (🟡 9:30–11:30, to recheck), Fed Challenge sessions (9:00–11:15 AM, 1:30–3:15 PM), STAT Class 9, MKTG S5–S8. We'll update once the school schedule is out",
          "cn": "📖 **12/4–5 周末准备卡片与课表占位**:FNCE 期末(🟡 9:30–11:30,待确认)、Fed Challenge 场次(上午 9:00–11:15、下午 1:30–3:15)、STAT Class 9、MKTG S5–S8。学校课表公布后更新"
        },
        {
          "kr": "📝 **FNCE 기말 형식**(객관식 30–40개와 에세이 1–2개, 손글씨 단면 1장, 양면 불가), Final Practice 와 Q3 답안, Class Recordings 녹화, TA 화 20:00 Gupta 로 정정",
          "en": "📝 **FNCE final format** (30–40 multiple-choice and 1–2 essays, one single-sided handwritten sheet, no double-sided), Final Practice and Q3 answers, Class Recordings, TA hours corrected to Tue 8 PM Gupta",
          "cn": "📝 **FNCE 期末形式**(30–40 道选择题与 1–2 道论述题,单面手写一张,不可双面)、Final Practice 与 Q3 答案、Class Recordings 录像、TA 更正为周二 20:00 Gupta"
        },
        {
          "kr": "🧩 **MKTG 케이스 방식 정정**: 팀 브리프는 걷지도 채점하지도 않고, 수업 중 팀을 무작위로 지목합니다. Post Lecture Slides S1–S4 게시, 시뮬레이션 보고서 표기 차이는 🟡(12/4 수업에서 확인)",
          "en": "🧩 **MKTG case format corrected**: the team brief is neither collected nor graded, and teams are called at random in class. Post Lecture Slides S1–S4 are up; the simulation write-up details conflict 🟡 (to be confirmed Dec 4)",
          "cn": "🧩 **MKTG 案例方式更正**:小组简报不收也不评分,课上随机点名小组。S1–S4 的 Post Lecture Slides 已上传,模拟报告标注不一致 🟡(12/4 课上确认)"
        },
        {
          "kr": "🧱 **블록위크**: 12월 블록위크는 과목별 CMQ 게시(11/11), P/F 와 DROP 마감은 과목별, 전 일정 대면 필수인 과목이 있음 / 봄 지망은 11/16 09:00 마감, 결과 발표 대기 / 🦃 11/26–27 추수감사절에는 시험, 과제 없음",
          "en": "🧱 **Block week**: December CMQs are posted (Nov 11); P/F and DROP deadlines vary by course; some courses require in-person attendance every day / spring preferences due Nov 16, 9:00 AM, results pending / 🦃 nothing due over Thanksgiving (Nov 26–27)",
          "cn": "🧱 **Block Week**:12 月各课程 CMQ 已发布(11/11),P/F 与退课截止因课程而异,有的课程要求每天现场出席 / 春季志愿 11/16 09:00 截止,结果待公布 / 🦃 11/26–27 感恩节没有考试和作业"
        }
      ]
    },
    {
      "date": "2026-11-03",
      "items": [
        {
          "kr": "📝 **2027 봄 블록위크 등록이 열렸습니다(11/2)**: 지망 제출 **11/16(월) 09:00 PT** 마감, 추첨은 양식을 낸 학생만 대상이고 2학년 우선, P/F 는 전공 불인정, SF 52 는 Influence 신청 불가",
          "en": "📝 **Spring 2027 block week registration is open (Nov 2)**: preferences due **Mon Nov 16, 9:00 AM PT**; the lottery covers only students who submitted the form, with second-years first; P/F doesn't count toward a major; SF 52 can't take Influence",
          "cn": "📝 **2027 春季 Block Week 已开放报名(11/2)**:志愿 **11/16(周一)09:00 PT** 截止;抽签只限提交表格的学生,二年级优先;P/F 不计入专业;SF 52 不能选 Influence"
        },
        {
          "kr": "🎉 **11/6(금) 하우스 파티는 7:30 PM 시작**으로 바뀌었습니다(호스트 공지 11/2). STAT 이 7:15 PM 에 끝나니 수업 뒤 바로 가면 됩니다",
          "en": "🎉 **The Fri Nov 6 house party now starts at 7:30 PM** (host's update, Nov 2). STAT ends at 7:15 PM, so you can head over right after class",
          "cn": "🎉 **11/6(周五)家庭派对改为 7:30 PM 开始**(主办人 11/2 通知)。STAT 7:15 PM 下课,下课后直接过去即可"
        },
        {
          "kr": "🧹 **지난 문구 정리**: 11/2 봄방학 글로벌 프로그램 마감, '봄 블록위크 오픈 예정', 'MKTG 11월 초 개설' 문구를 내렸고, STAT Quiz 4 는 '지금 열림'으로, Fed Challenge 남은 슬롯(3:00 PM BoE, 3:15 PM BoJ)은 11/2 기준으로 고쳤습니다",
          "en": "🧹 **Cleanup**: removed the Nov 2 spring break global program deadline and the 'block week opening soon' and 'MKTG opens in early November' notes; STAT Quiz 4 now shows as open, and the Fed Challenge open slots (3:00 PM BoE, 3:15 PM BoJ) are updated as of Nov 2",
          "cn": "🧹 **清理过期内容**:移除 11/2 春假全球项目截止,以及“Block Week 即将开放”“MKTG 11月初开放”等提示;STAT Quiz 4 改为“现已开放”,Fed Challenge 剩余时段(3:00 PM BoE、3:15 PM BoJ)更新为截至 11/2"
        },
        {
          "kr": "🧹 **지난 정보 2차 정리**: 일정표의 파티 시간(7:30 PM), STAT 중간 시험지와 정답 공개(10/31), Pras 스터디 최신 상황(11/2 취소, 다음 11/10), Fed 남은 슬롯 11/3 기준, 블록위크 대기 숫자에 8/23 기준 표시, Cohort Communication 최근 파일과 공지, 지난 정정 문구를 고쳤습니다",
          "en": "🧹 **Second cleanup of stale info**: the party time in the timetable (7:30 PM), STAT midterm exam and answers on Canvas (Oct 31), the latest on Pras sessions (Nov 2 canceled, next Nov 10), Fed open slots as of Nov 3, block week waitlist numbers marked as of Aug 23, Cohort Communication recent files and announcements, and old correction notes",
          "cn": "🧹 **第二次清理过期信息**:课表中的派对时间(7:30 PM)、STAT 期中试卷与答案已公开(10/31)、Pras 辅导最新情况(11/2 取消,下次 11/10)、Fed 剩余时段(截至 11/3)、Block Week 候补人数标注为 8/23 数据、Cohort Communication 近期文件与公告,以及旧的更正说明"
        },
        {
          "kr": "🧹 **지난 공지 문구 정리**: \"Class 4–6 슬라이드 게시\", \"Canvas 열림\", \"퀴즈 규칙 변경\", \"시험 형식 공개\"처럼 이미 지난 소식 문구를 참고용으로 바꾸거나 지웠고, 이번 주 준비 칸에서 지난 중간고사 결과와 배점 같은 일반 정보는 강의 정보로만 남겼습니다. 등록이 끝난 서울 블록위크 카드도 내렸습니다",
          "en": "🧹 **Old announcements cleaned up**: past news lines such as \"Class 4–6 slides posted\", \"Canvas is open\", \"quiz rules changed\" and \"exam format released\" are now plain reference notes or removed; general info like past midterm results and grading now lives only in Course info, not in this week's prep; the Seoul block week card (registration closed) is gone",
          "cn": "🧹 **清理过期公告**:\"第 4–6 课幻灯片已上传\"、\"Canvas 已开放\"、\"测验规则变更\"、\"考试形式公布\"等过期消息改为参考说明或删除;本周准备栏不再放期中成绩、评分比例等一般信息(保留在课程信息);已截止报名的首尔 Block Week 卡片也已移除"
        },
        {
          "kr": "🧱 **블록위크 칸을 공통 정보로 바꿨습니다**: 듣는 과목이 사람마다 달라 개별 과목 카드(Innovation, Leading Healthcare Organizations, Accountable AI)를 내리고, 일정별 마감(11/30–12/3, 12/14–16), 봄 지망 제출(11/16), 공통 규칙만 남겼습니다",
          "en": "🧱 **The Block Week section is now cohort-wide**: since everyone takes different courses, the individual course cards (Innovation, Leading Healthcare Organizations, Accountable AI) are gone; it now shows deadlines by cycle (Nov 30 – Dec 3, Dec 14–16), spring preferences (Nov 16) and the shared rules",
          "cn": "🧱 **Block Week 栏改为通用信息**:每个人选的课不同,因此撤下单门课程卡片(Innovation、Leading Healthcare Organizations、Accountable AI),只保留各轮截止(11/30–12/3、12/14–16)、春季志愿提交(11/16)与通用规则"
        }
      ]
    },
    {
      "date": "2026-10-31",
      "items": [
        {
          "kr": "⚠️ **11/6(금) 시간표 변경(10/31 학교 공지 파일)**: MKTG 9:30–12:30 과 FNCE 2:00–5:00 이 **두 섹션 합동, Room 660** 으로 바뀌었습니다. 토요일은 그대로(섹션별, Room 612/615)",
          "en": "⚠️ **Fri Nov 6 timetable changed (school file, Oct 31)**: MKTG 9:30–12:30 and FNCE 2:00–5:00 now meet **as one group in Room 660**. Saturday is unchanged (split by section, Rooms 612 and 615)",
          "cn": "⚠️ **11/6(周五)课表更新(10/31 学校文件)**:MKTG 9:30–12:30 与 FNCE 2:00–5:00 改为**两班合上,Room 660**。周六不变(分班,Room 612/615)"
        }
      ]
    },
    {
      "date": "2026-10-30",
      "items": [
        {
          "kr": "🗓 **11/6–7 시간표 반영**: 금요일 섹션 1 은 FNCE, 섹션 2 는 MKTG 로 시작(토요일은 반대), STAT 은 금 5:15–7:15 두 섹션 함께 Room 660, 점심 세션 2개(Penn Student Life 필참, Town Hall)도 Room 660",
          "en": "🗓 **Nov 6–7 timetable added**: on Friday Section 1 starts with FNCE and Section 2 with MKTG (reversed on Saturday); STAT meets as one group Fri 5:15–7:15 PM in Room 660, as do the two lunchtime sessions (Penn Student Life, required; Town Hall)",
          "cn": "🗓 **加入 11/6–7 课表**:周五第1班先上 FNCE、第2班先上 MKTG(周六相反);STAT 周五 5:15–7:15 两班合上 Room 660,两场午间活动(Penn Student Life 必须出席、Town Hall)也在 Room 660"
        },
        {
          "kr": "🆕 **MKTG 6110 Canvas 열림**: 실라버스 핵심(배점 20/10/10/25/35, 객관식 기말과 노트 1장), **수업 중 노트북과 휴대폰 금지**, 11/7 Unilever 케이스 팀 준비법(한 장 브리프, 무작위 지목, 팀 동일 점수)을 '다음 수업 준비'와 강의 정보에 정리",
          "en": "🆕 **MKTG 6110's Canvas is open**: the syllabus essentials (grading 20/10/10/25/35, a multiple-choice final with one page of notes), **no laptops or phones in class**, and how to prep the Nov 7 Unilever case as a team (one-page brief, random cold calls, one score per team), in Next class prep and Course info",
          "cn": "🆕 **MKTG 6110 Canvas 已开放**:大纲要点(评分 20/10/10/25/35,期末选择题可带一页笔记)、**课上禁用笔记本电脑与手机**、11/7 Unilever 案例的小组准备方式(一页简报、随机点名、全组同分),已整理到\"下次上课准备\"与课程信息"
        },
        {
          "kr": "📅 **새 일정 7건**: 봄 블록위크 등록 오픈 예정(11/2), Town Hall(11/7), Fed Challenge 슬라이드 업로드(12/5 9 AM), MKTG 게스트 스피커(12/5), MKTG Practice Quiz(12/12), 시뮬레이션 보고서(12/17), MKTG 기말(12/19, STAT 기말과 같은 날)",
          "en": "📅 **Seven new dates**: spring block week registration expected to open (Nov 2), Town Hall (Nov 7), Fed Challenge slide upload (Dec 5, 9 AM), MKTG guest speaker (Dec 5), MKTG practice quiz (Dec 12), simulation write-up (Dec 17), MKTG final (Dec 19, same day as the STAT final)",
          "cn": "📅 **新增 7 项日程**:春季 Block Week 预计开放报名(11/2)、Town Hall(11/7)、Fed Challenge 幻灯片上传(12/5 9 AM)、MKTG 嘉宾讲座(12/5)、MKTG Practice Quiz(12/12)、模拟报告(12/17)、MKTG 期末(12/19,与 STAT 期末同日)"
        },
        {
          "kr": "🏛 **Fed Challenge 슬롯 현황**: 16개 중 14개 마감, 남은 것은 오후 3:00 BoE, 3:15 BoJ / 12/5 오전은 섹션 2 MKTG 시간이라 내 섹션의 FNCE 시간과 맞는지 확인 🟡",
          "en": "🏛 **Fed Challenge slots**: 14 of 16 booked, only 3:00 PM (BoE) and 3:15 PM (BoJ) left / Dec 5 morning is Section 2's MKTG time, so check that your slot fits your section's FNCE block 🟡",
          "cn": "🏛 **Fed Challenge 时段**:16 个已约 14 个,只剩下午 3:00(BoE)与 3:15(BoJ)/ 12/5 上午是第2班的 MKTG 时间,请确认时段与本班 FNCE 时间相符 🟡"
        },
        {
          "kr": "🌏 **SF 반은 일본 GIP 참가 불가**(Landry 교수 안내), FNCE L15 토론용으로 10/28 FOMC 금리 동결 성명 링크 추가",
          "en": "🌏 **The SF class can't join the Japan GIP** (per Prof. Landry); added the Oct 28 FOMC statement (rates held) for the L15 discussion",
          "cn": "🌏 **SF 班无法参加日本 GIP**(Landry 教授告知);为 L15 讨论加入 10/28 FOMC 维持利率的声明链接"
        },
        {
          "kr": "🧹 지난 일정 1건(10/29 Scale School) 삭제",
          "en": "🧹 Removed one past item (Scale School, Oct 29)",
          "cn": "🧹 删除已过日程 1 条(10/29 Scale School)"
        }
      ]
    },
    {
      "date": "2026-10-26",
      "items": [
        {
          "kr": "🧹 **10/23–24 주말 정리**: 끝난 일정 7건, 10/23–24 시간표, 끝난 10월 블록위크 5과목, STAT 중간 전용 포인트를 뺐습니다",
          "en": "🧹 **Oct 23–24 weekend cleanup**: removed 7 past items, the Oct 23–24 timetable, the 5 finished October block week courses and the midterm-only STAT points",
          "cn": "🧹 **10/23–24 周末清理**:删除已过日程 7 条、10/23–24 课表、已结束的 10 月 Block Week 5 门课,以及 STAT 仅与期中相关的要点"
        },
        {
          "kr": "📖 **'다음 수업 준비'를 11/6–7 주말로 교체**: LGST 페이퍼(11/3), STAT HW3 와 Quiz 4(11/5), Class 8, FNCE Quiz #3 와 Fed Challenge 슬롯(11/5), L14 리딩과 11/7 게스트, MKTG 6110 첫 수업",
          "en": "📖 **\"Next class prep\" now covers the Nov 6–7 weekend**: LGST paper (Nov 3), STAT HW3 and Quiz 4 (Nov 5), Class 8, FNCE Quiz #3 and Fed Challenge slots (Nov 5), L14 readings and the Nov 7 guest, MKTG 6110's first class",
          "cn": "📖 **\"下次上课准备\"已换成 11/6–7 周末**:LGST 论文(11/3)、STAT HW3 与 Quiz 4(11/5)、Class 8、FNCE Quiz #3 与 Fed Challenge 时段(11/5)、L14 阅读与 11/7 嘉宾、MKTG 6110 第一次课"
        },
        {
          "kr": "🌏 **봄방학 글로벌 프로그램 신청 마감 11/2(월)** 추가: GIP, GMC, AI in Seattle IBW, WLV, Global Experiences 포털에서 신청, 좌석 제안은 48시간 안에 수락",
          "en": "🌏 **Spring break global program applications close Mon Nov 2**: GIP, GMC, AI in Seattle IBW, WLV; apply in the Global Experiences portal and accept offers within 48 hours",
          "cn": "🌏 新增 **春假全球项目申请 11/2(周一)截止**:GIP、GMC、AI in Seattle IBW、WLV,在 Global Experiences 门户申请,录取须 48 小时内接受"
        },
        {
          "kr": "🎙 **Executive Perspectives 동문 대담 4회** 추가(11/5, 11/12, 12/3 Zoom, 12/18 대면, 사전 등록)",
          "en": "🎙 Added **four Executive Perspectives alumni talks** (Nov 5, Nov 12, Dec 3 on Zoom, Dec 18 in person; registration required)",
          "cn": "🎙 新增 **4 场 Executive Perspectives 校友对谈**(11/5、11/12、12/3 Zoom,12/18 线下,需报名)"
        },
        {
          "kr": "📊 **STAT 중간 결과**(평균 약 75%, 28점 이상 A)와 HW2 채점, **LGST 6420 블록위크 일정표**(12/14–16 9:00–16:30 Room 660), Innovation BW 왓츠앱 그룹, FNCE TA 오피스아워 변경(Gupta 수 20:00), **화면의 가운뎃점은 쉼표로 표시**",
          "en": "📊 **STAT midterm results** (mean about 75%, 28+ = A) and HW2 grades, the **LGST 6420 block week schedule** (Dec 14–16, 9:00–4:30, Room 660), the Innovation BW WhatsApp group, the FNCE TA office-hour change (Gupta, Wed 8 PM), and **middle dots now display as commas**",
          "cn": "📊 **STAT 期中成绩**(平均约 75%,28 分以上 A)与 HW2 成绩、**LGST 6420 Block Week 日程**(12/14–16 9:00–16:30 Room 660)、Innovation BW WhatsApp 群、FNCE 助教答疑时间调整(Gupta 周三 20:00),**页面上的间隔号改为逗号显示**"
        }
      ]
    },
    {
      "date": "2026-10-19",
      "items": [
        {
          "kr": "🗓 **10/23–24 주말 시간표 반영**(학교 PDF 10/16) — **금 09:30–11:30 STAT 중간고사 → 13:00 FNCE, 둘 다 Room 660 합반** · 토요일은 섹션별 교차(STAT 612 · FNCE 615) · 식사·Hyatt 스터디룸·Wharton Pub · '다음 수업 준비' 카드와 일정표에 시간·강의실을 채웠습니다",
          "en": "🗓 **Oct 23–24 weekend timetable added** (school PDF, Oct 16) — **Fri: STAT midterm 9:30–11:30, then FNCE at 1:00, both in Room 660 with both sections** · Saturday sections swap (STAT 612 · FNCE 615) · meals, Hyatt study rooms and the Wharton Pub · times and rooms now fill the \"Next class prep\" cards and the timetable",
          "cn": "🗓 **已加入 10/23–24 周末课表**(学校 PDF,10/16)— **周五 09:30–11:30 STAT 期中 → 13:00 FNCE,均在 Room 660 两班合上** · 周六两班交替(STAT 612 · FNCE 615)· 用餐、Hyatt 自习室与 Wharton Pub · 「下次上课准备」卡片与课表已补上时间与教室"
        },
        {
          "kr": "📝 **STAT** — 기출 표지 공통 규칙(0.05 · 95% CI · 양측 · 자연로그 · 오답 감점 없음)과 기출별 형식 · Pras 녹화 세션이 중간 범위를 다 다룬다는 확인(10/14) · 계산기는 아직 공지 없음",
          "en": "📝 **STAT** — rules repeated on past exam covers (0.05 · 95% CI · two-sided · natural log · no penalty for wrong answers) and each past exam's format · Pras confirmed his recorded sessions cover the full midterm range (Oct 14) · still no word on calculators",
          "cn": "📝 **STAT** — 往年试卷封面共同规则(0.05 · 95% 置信区间 · 双侧 · 自然对数 · 答错不扣分)与各套真题形式 · Pras 确认录播课覆盖期中全部范围(10/14)· 计算器规定仍未公布"
        },
        {
          "kr": "📈 **FNCE** — 중간 통계 정정(Canvas Home 평균 70.0 · 표준편차 12.8) · 본인 시험지 공개 → **재채점 요청은 1주 안(10/22까지 권장)** · **Fed Challenge 기관·슬롯 신청 마감 11/5(선착순)** 추가",
          "en": "📈 **FNCE** — midterm stats corrected (Canvas Home: mean 70.0 · SD 12.8) · your exam is posted → **regrade requests within a week (aim for Oct 22)** · **Fed Challenge institution and slot sign-up closes Nov 5 (first come)** added",
          "cn": "📈 **FNCE** — 期中统计更正(Canvas Home:平均 70.0 · 标准差 12.8)· 本人试卷已公开 → **复核申请须在一周内(建议 10/22 前)** · 新增 **Fed Challenge 机构与时段报名 11/5 截止(先到先得)**"
        },
        {
          "kr": "➕ **새 일정** — Student Social Committee 대표 추천(10/26) · WEMBA 52 하우스 파티(11/6) · Excel for Finance 웨비나(11/11) · Career Reps 발표(SF Luis Valencia · 10/19)",
          "en": "➕ **New** — Student Social Committee nominations (Oct 26) · WEMBA 52 house party (Nov 6) · Excel for Finance webinar (Nov 11) · Career Reps announced (SF: Luis Valencia · Oct 19)",
          "cn": "➕ **新增** — Student Social Committee 代表提名(10/26)· WEMBA 52 家庭派对(11/6)· Excel for Finance 研讨会(11/11)· Career Reps 名单公布(SF:Luis Valencia · 10/19)"
        },
        {
          "kr": "🧹 지난 항목 정리 — 10/13 블록위크 DROP·P/F 마감 · 10/14 LinkedIn 세션",
          "en": "🧹 Cleared past items — the Oct 13 block-week DROP/P-F deadline · the Oct 14 LinkedIn session",
          "cn": "🧹 已清理过期项目 — 10/13 Block Week DROP/P-F 截止 · 10/14 LinkedIn 讲座"
        }
      ]
    },
    {
      "date": "2026-10-12",
      "items": [
        {
          "kr": "🧹 **맨 위를 '다음 수업 준비'로 정리했습니다** — 10/23–24 수업에 필요한 것만(언제 · 무엇을 읽고 · 무엇을 내고 · 무엇을 가져갈지) 과목당 카드 1장으로 줄였고, 과목 일반 정보는 아래 **'강의 정보'** 로 옮겼습니다",
          "en": "🧹 **The top section is now \"Next class prep\"** — one card per course with only what the Oct 23–24 classes need (when, what to read, what to submit, what to bring); general course info moved down to **\"Course info\"**",
          "cn": "🧹 **顶部改为\"下次上课准备\"** — 每门课一张卡片,只放 10/23–24 上课所需(时间 · 阅读 · 提交 · 携带);课程一般信息移到下方 **\"课程信息\"**"
        },
        {
          "kr": "📅 **'다가오는 일정'은 다음 수업 주말(10/24)까지만** 보이고, 그 뒤는 **'더 보기'** 로 펼칩니다",
          "en": "📅 **\"Upcoming\" now shows only items through the next class weekend (Oct 24)**; tap **\"More\"** for the rest",
          "cn": "📅 **\"近期日程\"只显示到下个上课周末(10/24)**,其余点 **\"更多\"** 展开"
        },
        {
          "kr": "⚠️ **LGST 최종 페이퍼 마감 정정: 10/27 → 11/3(화) 23:59 PT**(교수 10/10 안내) · 600단어 이하 · 연장 없음",
          "en": "⚠️ **LGST final paper deadline corrected: Oct 27 → Tue Nov 3, 11:59 PM PT** (per the professor on Oct 10) · 600 words max · no extensions",
          "cn": "⚠️ **LGST 期末论文截止更正:10/27 → 11/3(周二)23:59 PT**(教授 10/10 说明)· 不超过 600 词 · 不予延期"
        },
        {
          "kr": "📝 **STAT 중간고사(10/23) 확정 사항 반영** — 객관식 36문항 · 2시간 · 케이스북 1–10장(포트폴리오 최적화·회귀 제외) · 치트시트 1장 양면 · 시작 시각은 시간표가 나오면 넣습니다(기존 20:59 표기는 Canvas 성적 칸 마감일이라 뺐어요)",
          "en": "📝 **STAT midterm (Oct 23) details added** — 36 multiple-choice · 2 hours · casebook ch. 1–10 (no portfolio optimization, no regression) · one two-sided cheat sheet · the start time goes in once the timetable is out (the old 8:59 PM was just the Canvas gradebook due date)",
          "cn": "📝 **补充 STAT 期中(10/23)确认事项** — 36 道选择题 · 2 小时 · 案例书第 1–10 章(不含投资组合优化与回归)· 小抄 1 张双面 · 开考时间待课表公布后补上(原先的 20:59 只是 Canvas 成绩栏截止日)"
        },
        {
          "kr": "🗓 일정표를 **10/23–24 주말**로 넘겼습니다(시간·강의실은 학교 시간표 공개 후) · 지난 마감·행사는 정리했습니다",
          "en": "🗓 The timetable now shows the **Oct 23–24 weekend** (times and rooms once the school posts them) · past deadlines and events cleared out",
          "cn": "🗓 课表已切换到 **10/23–24 周末**(时间与教室待学校公布)· 已清理过期截止与活动"
        }
      ]
    },
    {
      "date": "2026-10-07",
      "items": [
        {
          "kr": "📖 **LGST Unit III 리딩 콜드콜 카드 페이지를 새로 만들었습니다** — Pershing · ABC와 FCC · Meyer · Uber의 핵심, 인물 카드 85개, 예상 콜드콜과 영어 답, 7쪽 요약본 인쇄 · LGST 과목 카드 맨 위 링크에서 열립니다",
          "en": "📖 **New: LGST Unit III reading cold-call cards** — key points for Pershing, ABC & FCC, Meyer and Uber, 85 who's-who cards, likely cold calls with English answers, and a 7-page cram-sheet print · open it from the top link on the LGST course card",
          "cn": "📖 **新增:LGST Unit III 阅读冷点名卡片** — Pershing、ABC 与 FCC、Meyer、Uber 的要点,85 张人物卡,可能被问的问题与英文回答,以及 7 页精简版打印 · 从 LGST 课程卡片顶部的链接打开"
        },
        {
          "kr": "⚠️ **STAT Quiz 2 마감이 10/7(수) 23:59 PT 로 당겨졌습니다**(Canvas 10/4·10/7 확인, 원문 10/8 02:59 ET) — 기존 표기 10/8 20:59 보다 약 21시간 빠릅니다 · Canvas 이름 \"Pre-class Quiz 2\" · 마감 목록·준비 카드·STAT 카드·일정표 모두 수정",
          "en": "⚠️ **STAT Quiz 2 now closes Wed Oct 7, 11:59 PM PT** (checked on Canvas Oct 4 and Oct 7; ET original Oct 8, 2:59 AM) — about 21 hours earlier than the Oct 8, 8:59 PM shown before · named \"Pre-class Quiz 2\" on Canvas · fixed in the deadline list, prep cards, STAT card and timetable",
          "cn": "⚠️ **STAT Quiz 2 截止提前至 10/7(周三)23:59 PT**(10/4·10/7 Canvas 核实,东部时间原文 10/8 02:59)— 比此前标注的 10/8 20:59 早约21小时 · Canvas 名称 \"Pre-class Quiz 2\" · 截止列表、准备卡、STAT 卡、课表均已更正"
        },
        {
          "kr": "⏰ **FNCE 중간고사는 10/8(목) 10:00 정각 시작**(Cohort Communication 10/7 공지) — 10:00 전에 배정 강의실 착석, LockDown 설치 완료 상태로 대기 · 조식은 9:30 까지 · 🚪 강의실 **O–S = 612**(교수 10/6 공지 기준, 학교 일정표 표기 정정) · A–N 660 · T–Z 615",
          "en": "⏰ **The FNCE midterm starts at 10:00 sharp on Thu Oct 8** (Cohort Communication, Oct 7) — be seated in your assigned room before 10:00 with LockDown installed · breakfast ends at 9:30 · 🚪 room **O–S = 612** (per the professor's Oct 6 announcement, correcting the school schedule) · A–N 660 · T–Z 615",
          "cn": "⏰ **FNCE 期中 10/8(周四)10:00 准时开始**(10/7 Cohort Communication 公告)— 10:00 前到指定教室就座并装好 LockDown · 早餐供应至 9:30 · 🚪 教室 **O–S = 612**(以教授 10/6 公告为准,更正学校课表写法)· A–N 660 · T–Z 615"
        },
        {
          "kr": "📝 **FNCE 시험 규칙 보강**(교수 10/6 공지) — **LockDown 은 목요일 전에 설치·테스트, 없으면 응시 불가**(문의 courseware@wharton.upenn.edu) · 노트 뒷면은 계산용 OK, 연습지 별도 제공 · Canvas 안에도 계산기 · macOS 를 업그레이드했다면 Rosetta 가 필요할 수 있음(동기 제보) · Files 에 Quiz 2 문제·정답(10/5)",
          "en": "📝 **FNCE exam rules filled in** (professor, Oct 6) — **install and test LockDown before Thursday; without it you cannot take the exam** (help: courseware@wharton.upenn.edu) · the back of your sheet is fine for calculations, and scratch paper is provided · Canvas has a built-in calculator · after a macOS upgrade LockDown may need Rosetta (classmate tip) · Quiz 2 questions and key in Files (Oct 5)",
          "cn": "📝 **补充 FNCE 考试规则**(教授 10/6 公告)— **周四前务必安装并测试 LockDown,没有则无法应考**(咨询 courseware@wharton.upenn.edu)· 笔记背面可作演算,另发草稿纸 · Canvas 内置计算器 · 升级过 macOS 的话 LockDown 可能需要 Rosetta(同学提醒)· Files 新增 Quiz 2 题目与答案(10/5)"
        },
        {
          "kr": "📊 **STAT HW1 채점 공개**(평균 13.43 / 16) · 해설·분포 파일(10/5) · Pras Session 5(중간고사 리뷰) 녹화·연습문제 공유(10/7) · 🪔 Diwali 드링크 티켓은 목 아침부터 프런트 데스크 옆 Credenza · 🍽 디너 #1 Greenphire 크레딧 사용 안내는 Cohort Communication",
          "en": "📊 **STAT HW1 grades are out** (mean 13.43 / 16) · solutions and distribution files (Oct 5) · Pras's Session 5 (midterm review) recording and practice problems shared (Oct 7) · 🪔 Diwali drink tickets at the credenza by the front desk from Thursday morning · 🍽 how to use the dinner #1 Greenphire credit: see Cohort Communication",
          "cn": "📊 **STAT HW1 成绩公布**(平均 13.43 / 16)· 答案与分布文件(10/5)· Pras 第5次辅导(期中复习)录像与练习题已分享(10/7)· 🪔 排灯节饮品券周四上午起在前台旁边柜领取 · 🍽 晚餐 #1 Greenphire 额度使用说明见 Cohort Communication"
        },
        {
          "kr": "➕ 새 일정 — **10/8 Len Lodish 교수 어드바이징 신청**(SignUpGenius, 자리 소수) · **10/10 SF 코호트 본파이어**(토 수업 후) · **10/19–21 Cloudflare Connect**(와튼 학생 무료) · 🗑 지난 FNCE Quiz #2(10/4)·AI for Nonprofits(10/6) 삭제",
          "en": "➕ New dates — **Oct 8: sign up for advising with Prof. Len Lodish** (SignUpGenius, few slots) · **Oct 10: SF cohort bonfire** (after Saturday class) · **Oct 19–21: Cloudflare Connect** (free for Wharton students) · 🗑 removed the past FNCE Quiz #2 (Oct 4) and AI for Nonprofits (Oct 6)",
          "cn": "➕ 新日程 — **10/8 Len Lodish 教授咨询报名**(SignUpGenius,名额少)· **10/10 SF 班篝火聚会**(周六课后)· **10/19–21 Cloudflare Connect**(沃顿学生免费)· 🗑 删除已过的 FNCE Quiz #2(10/4)与 AI for Nonprofits(10/6)"
        }
      ]
    },
    {
      "date": "2026-10-01",
      "items": [
        {
          "kr": "🗓 **10/8–10 공식 시간표를 올렸습니다**(학교 PDF 10/1) — 목 9:30 FNCE 중간(강의실 성별 A–N 660 · P–S 612 · T–Z 615) → 13:00 STAT 두 섹션 합반 Room 660 · 금·토는 섹션별로 LGST(612)와 FNCE·STAT(615)를 교차 · 금 16:15 McNulty Room 641 AB · 18:00 Diwali 디너 → 20:30 Hyatt Garden Room 파티 · Hyatt 스터디룸 금 17–23시",
          "en": "🗓 **The official Oct 8–10 timetable is up** (school PDF, Oct 1) — Thu 9:30 FNCE midterm (rooms by last name A–N 660 · P–S 612 · T–Z 615) → 1 PM joint STAT in Room 660 · Fri and Sat the sections swap between LGST (612) and FNCE/STAT (615) · Fri 4:15 PM McNulty in Room 641 AB · 6 PM Diwali dinner → 8:30 PM party in the Hyatt Garden Room · Hyatt study rooms Fri 5–11 PM",
          "cn": "🗓 **10/8–10 正式课表已上线**(学校 PDF 10/1)— 周四 9:30 FNCE 期中(按姓氏 A–N 660 · P–S 612 · T–Z 615)→ 13:00 STAT 两班合上 Room 660 · 周五、周六两班在 LGST(612)与 FNCE·STAT(615)之间交替 · 周五 16:15 McNulty Room 641 AB · 18:00 排灯节晚餐 → 20:30 Hyatt Garden Room 舞会 · Hyatt 自习室周五 17–23 点"
        },
        {
          "kr": "⚠️ **블록위크 ADD 마감 정정** — 10월 사이클 **10/9(금) 9 AM PT**(10/5 아님, PHL 과목은 9 AM ET) · 11/30–12/3 사이클 **11/27** · 12/14–16 사이클 **12/11** — 학교 Add/Drop 안내 PDF 기준 · DROP·P/F 는 10/13 · 12/1 · 12/15",
          "en": "⚠️ **Block week ADD deadlines corrected** — October cycle **Fri Oct 9, 9 AM PT** (not Oct 5; PHL courses 9 AM ET) · Nov 30–Dec 3 cycle **Nov 27** · Dec 14–16 cycle **Dec 11** — per the school's Add/Drop instructions PDF · DROP and P/F Oct 13, Dec 1, Dec 15",
          "cn": "⚠️ **更正 Block Week 加课截止** — 10月轮 **10/9(周五)PT 上午9点**(不是 10/5;PHL 课程为东部上午9点)· 11/30–12/3 轮 **11/27** · 12/14–16 轮 **12/11** — 依据学校 Add/Drop 说明 PDF · 退课·P/F 截止 10/13 · 12/1 · 12/15"
        },
        {
          "kr": "📝 **FNCE 중간고사를 9:30 블록으로** 수정(교수 슬라이드는 10:00 시작) · STAT Quiz 2 는 **10/2 23:59 PT 공개 → 10/8 20:59 PT 마감**으로 정리 · Quiz 3 공개 시각(10/17 21:00) 추가",
          "en": "📝 **FNCE midterm moved to the 9:30 block** (the professor's slide says a 10:00 start) · STAT Quiz 2 set to **opens Oct 2, 11:59 PM PT → due Oct 8, 8:59 PM PT** · Quiz 3 opening time (Oct 17, 9 PM) added",
          "cn": "📝 **FNCE 期中改为 9:30 时段**(教授幻灯片写 10:00 开始)· STAT Quiz 2 定为 **10/2 23:59 PT 开放 → 10/8 20:59 PT 截止** · 补充 Quiz 3 开放时间(10/17 21:00)"
        },
        {
          "kr": "➕ 새 일정 — **10/9 12:00 Startup Bootcamp 등록 마감**(부트캠프 10/24 16:15–19:30) · **10/11 Authors@Wharton Adam Grant × M. Night Shyamalan**(라이브스트림) · **11/6 Penn Student Life 점심 발표** · 🗑 지난 9/29 Authors@Wharton 삭제",
          "en": "➕ New dates — **Oct 9, noon: Startup Bootcamp sign-up closes** (bootcamp Oct 24, 4:15–7:30 PM) · **Oct 11 Authors@Wharton, Adam Grant × M. Night Shyamalan** (livestream) · **Nov 6 Penn Student Life lunchtime presentation** · 🗑 removed the past Sep 29 Authors@Wharton",
          "cn": "➕ 新日程 — **10/9 12:00 Startup Bootcamp 报名截止**(训练营 10/24 16:15–19:30)· **10/11 Authors@Wharton:Adam Grant × M. Night Shyamalan**(直播)· **11/6 Penn Student Life 午间介绍会** · 🗑 删除已过的 9/29 Authors@Wharton"
        },
        {
          "kr": "🆕 **2027 봄 SF AI 블록위크 2개**(9/29 Werbach 교수 메일) · 🤖 **Claude Enterprise 전원 제공**(10/1) · 📊 STAT Pras 헬프 세션 팁 · `BBS_All_Assignments.pdf` 10/1 갱신 · ⚖️ LGST 발표 가이드를 교수 안내문 기준으로 정정(개요는 짧게, 시사점 1~2개를 깊게)",
          "en": "🆕 **Two new AI block weeks in SF, spring 2027** (Prof. Werbach, Sep 29) · 🤖 **Claude Enterprise for everyone** (Oct 1) · 📊 STAT tips from Pras's help session · `BBS_All_Assignments.pdf` updated Oct 1 · ⚖️ LGST presentation guidance corrected to match the professor's brief (short recap, one or two implications in depth)",
          "cn": "🆕 **2027 春季 SF 新增两门 AI Block Week**(Werbach 教授 9/29 邮件)· 🤖 **全体可用 Claude Enterprise**(10/1)· 📊 STAT Pras 辅导课提示 · `BBS_All_Assignments.pdf` 10/1 更新 · ⚖️ 按教授说明更正 LGST 展示要求(概述从简,深挖一两个启示)"
        }
      ]
    },
    {
      "date": "2026-09-27",
      "items": [
        {
          "kr": "🧹 **9/25–26 주말 정리** — 지난 마감 4건(STAT Quiz 1·HW1, LGST Quiz #2, 네트워킹 워크숍) 삭제, 준비 카드 4장 전부 재작성, 9/25–26 시간표 삭제 → **10/8–10 임시판**(공식 PDF 대기)",
          "en": "🧹 **Sep 25–26 weekend cleared** — four past deadlines removed (STAT Quiz 1 and HW1, LGST Quiz #2, networking workshop), all four prep cards rewritten, Sep 25–26 timetable replaced by a **placeholder for Oct 8–10** (official PDF pending)",
          "cn": "🧹 **9/25–26 周末清理** — 删除 4 项已过截止(STAT Quiz 1·HW1、LGST Quiz #2、社交工作坊),重写全部 4 张准备卡,9/25–26 课表替换为 **10/8–10 临时版**(等待官方 PDF)"
        },
        {
          "kr": "📗 **STAT HW2 상세 + Waterman 팁 4개**(|값−목표값| · unequal variances · 작은 n+왜도에 t-test 금지 · 결론 문장 일치) · Quiz 2 범위(Class 3–4) · **중간고사 형식(객관식·2시간·케이스북 1–10장)** 과 \"practice exams 가 최고의 준비\"",
          "en": "📗 **STAT HW2 details plus Waterman's four tips** (|value−target|, unequal variances, no t-test on small skewed data, matching conclusion) · Quiz 2 scope (Classes 3–4) · **midterm format (multiple choice, 2 hours, Casebook 1–10)** and \"practice exams are the best preparation\"",
          "cn": "📗 **STAT HW2 细节 + Waterman 四条提示**(|值−目标值|·unequal variances·小样本偏态不做 t 检验·结论句一致)· Quiz 2 范围(Class 3–4)· **期中形式(选择题·2小时·案例集 1–10章)** 与\"模拟考是最好的准备\""
        },
        {
          "kr": "🎤 **LGST 남은 2세션 로드맵 + 그룹 발표 준비 카드**(슬라이드 10/8 17:00 · 8분 + Q&A · \"덜 알려진 사례 + 독창적 각도\") · 참여 점수 25% 평가 방식 · Unit III 리딩 3편",
          "en": "🎤 **LGST roadmap for the last two sessions plus a group-presentation prep card** (slides due Oct 8, 5 PM · 8 min plus Q&A · \"lesser-known case, original angle\") · how the 25% engagement grade works · the three Unit III readings",
          "cn": "🎤 **LGST 剩余 2 节路线图 + 小组展示准备卡**(幻灯片 10/8 17:00 · 8分钟 + 问答 · \"鲜为人知的案例 + 独到角度\")· 25% 参与分评法 · Unit III 三篇阅读"
        },
        {
          "kr": "🧪 STAT 카드에 **Class 3–4 수업 요약** 포인트 추가(신뢰구간·샘플링·가설검정·두 표본 비교, \"모든 검정은 표준오차 세기\")",
          "en": "🧪 Added a **Classes 3–4 summary** point to the STAT card (confidence intervals, sampling, hypothesis testing, two-sample comparisons, \"every test is standard-error counting\")",
          "cn": "🧪 STAT 卡新增 **Class 3–4 课程要点**(置信区间·抽样·假设检验·双样本比较,\"所有检验都是在数标准误\")"
        },
        {
          "kr": "🤝 마감 목록 +1: 10/6 AI for Nonprofits Learning Lab(선택) · NEW 배지 리셋(HW2·Quiz 2·중간고사·10/6 만 NEW)",
          "en": "🤝 Deadline list +1: Oct 6 AI for Nonprofits Learning Lab (optional) · NEW badges reset (only HW2, Quiz 2, the midterm and Oct 6 are NEW)",
          "cn": "🤝 截止列表 +1:10/6 AI for Nonprofits Learning Lab(可选)· 重置 NEW 标记(仅 HW2·Quiz 2·期中·10/6 为 NEW)"
        }
      ]
    },
    {
      "date": "2026-09-24",
      "items": [
        {
          "kr": "🔁 **STAT HW1 마감이 9/26(토) 23:59 PT 로 하루 연장**됐습니다(Waterman Canvas 공지 9/24) — 마감 목록·준비 카드·STAT 카드 모두 갱신",
          "en": "🔁 **STAT HW1 moved to Sat Sep 26, 11:59 PM PT** (Waterman, Canvas announcement Sep 24) — updated in the deadline list, the prep card and the STAT card",
          "cn": "🔁 **STAT HW1 截止延至 9/26(周六)23:59 PT**(Waterman Canvas 公告 9/24)— 截止列表·准备卡·STAT 卡均已更新"
        },
        {
          "kr": "⭐ **LGST Quiz #2 형식 확정** — Quiz 1 답안지(9/24 메일) 기준 서술형 3문항 각 1점, 리딩 근거·저자 식별 필수, 요약만 쓰면 0점 · 평균 2/3, 커브 적용 · 채점지는 금요일 점심 강의실에서 반환 · Chiquita·Whoriskey 기사 위치(Penn Libraries 탭) 표시",
          "en": "⭐ **LGST Quiz #2 format confirmed** — per the Quiz 1 key (emailed Sep 24): three short answers, one point each, must be grounded in a reading with the author named, a bare summary earns zero · class mean 2/3, curved · graded quizzes returned over Friday lunch · noted where the Chiquita and Whoriskey articles live (Penn Libraries tab)",
          "cn": "⭐ **LGST Quiz #2 形式确认** — 按 Quiz 1 答案(9/24 邮件):简答3题每题1分,须基于阅读并写出作者,只写摘要得0分 · 平均 2/3,调分 · 试卷周五午餐时在教室发还 · 标注 Chiquita·Whoriskey 文章位置(Penn Libraries 标签)"
        },
        {
          "kr": "🗓 **준비 카드를 이번 주말 기준으로 정리** — 지난 P3·Career Reps 마감(9/20) 삭제, 오늘 STAT Quiz 1(Canvas 명칭 \"Pre-class Quiz 1\")·금요일 \"Exit Interview\" 필독 추가",
          "en": "🗓 **Prep card reset for this weekend** — removed the expired P3 and Career Reps deadlines (Sep 20); added tonight’s STAT Quiz 1 (shown on Canvas as \"Pre-class Quiz 1\") and the Friday \"Exit Interview\" must-read",
          "cn": "🗓 **准备卡按本周末重整** — 删除已过期的 P3·Career Reps 截止(9/20),新增今晚 STAT Quiz 1(Canvas 名称 \"Pre-class Quiz 1\")与周五 \"Exit Interview\" 必读"
        },
        {
          "kr": "➕ 새 일정 2건 — **9/29(화) 15:00 PT Authors@Wharton Angela Duckworth × Adam Grant 라이브스트림**(선택) · **10/9 Wharton EMBA Startup Bootcamp 등록 마감**(선택) · 🍽️ 10/8 디너: **Greenphire ClinCard $120 적립 완료**(9/22 메일)",
          "en": "➕ Two new items — **Tue Sep 29, 3 PM PT: Authors@Wharton livestream, Angela Duckworth with Adam Grant** (optional) · **Oct 9: Wharton EMBA Startup Bootcamp registration deadline** (optional) · 🍽️ Oct 8 dinner: **$120 is now loaded on the Greenphire ClinCard** (Sep 22 email)",
          "cn": "➕ 新增2项 — **9/29(周二)15:00 PT Authors@Wharton 直播 Angela Duckworth × Adam Grant**(可选)· **10/9 Wharton EMBA Startup Bootcamp 报名截止**(可选)· 🍽️ 10/8 晚餐:**Greenphire ClinCard 已充值 $120**(9/22 邮件)"
        },
        {
          "kr": "🗂 STAT Files 갱신 — 기출 Exam 1–3 해설본(annotated) 재업로드(9/21) · class2–4 슬라이드 4up 인쇄본 · Q-Q plot 자료(9/19)",
          "en": "🗂 STAT Files refreshed — annotated solutions for past Exams 1–3 re-uploaded (Sep 21) · 4-up print versions of the class 2–4 slides · Q-Q plot material (Sep 19)",
          "cn": "🗂 STAT Files 更新 — 历年 Exam 1–3 批注版答案重新上传(9/21)· class2–4 幻灯片四合一打印版 · Q-Q 图资料(9/19)"
        }
      ]
    },
    {
      "date": "2026-09-18",
      "items": [
        {
          "kr": "🗓 **9/25–26 수업 주말 시간표를 올렸습니다**(학교 PDF 9/17) — 금 LGST/STAT 오전·오후 교차, 17:15 네트워킹 워크샵 Room 660, 토 오전·오후 교차, **토요일 LGST 세션에 Quiz #2** · 각 수업 칸에 리딩·범위·HW1 마감 표시 · Hyatt 스터디룸(금 17–23시)·Wharton Pub(Eclipse Bar 금 20:30–23:30) 안내",
          "en": "🗓 **The Sep 25–26 class weekend timetable is up** (school PDF, Sep 17) — LGST and STAT swap morning and afternoon on Friday, the 5:15 PM networking workshop in Room 660, the same swap on Saturday, and **LGST Quiz #2 in the Saturday session** · each class cell carries its readings, scope and the HW1 deadline · Hyatt study rooms (Fri 5–11 PM) and the Wharton Pub (Eclipse Bar, Fri 8:30–11:30 PM)",
          "cn": "🗓 **9/25–26 上课周末课表已上线**(学校 PDF 9/17)— 周五 LGST/STAT 上下午互换,17:15 社交工作坊 Room 660,周六同样互换,**周六 LGST 课上进行 Quiz #2** · 各课格标注阅读·范围·HW1 截止 · Hyatt 自习室(周五 17–23时)与 Wharton Pub(Eclipse Bar 周五 20:30–23:30)"
        },
        {
          "kr": "💼 **Career Management 가을 프로그램 3건 추가**(Career Newsletter 9/15) — **10/14 LinkedIn + AI Career Secrets**(가상 17:00) · **10/23 Career Conversations with Alumni**(17:30–20:30, STAT 중간 당일) · **10/29 Scale School with Gad Allon**(Room 660, 자리 한정) · 새 커리어 코치 Jill Huggett 합류, CareerPath 에 Alumni Career Experts(ACE) 탭 신설",
          "en": "💼 **Three Career Management events added** (Career Newsletter, Sep 15) — **Oct 14 LinkedIn + AI Career Secrets** (virtual, 5 PM) · **Oct 23 Career Conversations with Alumni** (5:30–8:30 PM, same day as the STAT midterm) · **Oct 29 Scale School with Gad Allon** (Room 660, limited seats) · new career coach Jill Huggett, and a new Alumni Career Experts (ACE) tab in CareerPath",
          "cn": "💼 **新增 Career Management 秋季活动3项**(9/15 Career Newsletter)— **10/14 LinkedIn + AI Career Secrets**(线上 17:00)· **10/23 Career Conversations with Alumni**(17:30–20:30,与 STAT 期中同日)· **10/29 Scale School with Gad Allon**(Room 660,名额有限)· 新职业教练 Jill Huggett 加入,CareerPath 新增 Alumni Career Experts(ACE)标签"
        },
        {
          "kr": "📚 **10월 블록위크 자료가 올라오기 시작했습니다** — MGMT 7640(Tech in the SF Bay Area) 실라버스·CMQ, LGST 7500 CMQ 가 Cohort Communication ▸ Files 에. ADD 마감은 **10/5(월) 9 AM PT** 로 2주 남았습니다",
          "en": "📚 **October block-week materials are starting to appear** — the MGMT 7640 (Tech in the SF Bay Area) syllabus and CMQ and the LGST 7500 CMQ are in Cohort Communication ▸ Files. The ADD deadline, **Mon Oct 5, 9 AM PT**, is two weeks out",
          "cn": "📚 **10月 Block Week 资料开始发布** — MGMT 7640(Tech in the SF Bay Area)大纲·CMQ 与 LGST 7500 CMQ 已在 Cohort Communication ▸ Files。ADD 截止 **10/5(周一)9 AM PT**,还有两周"
        },
        {
          "kr": "🧹 **정리** — LGST 발표 주제 제출(9/16) 항목은 지나서 내렸고 발표 카드에 \"제출 완료·교수 회신\" 으로 표기 · 「지금 준비」첫 카드를 9/20 P3·Career Reps 마감과 Hyatt 예약 확인으로 갱신 · 9/11–12 시간표는 9/25–26 으로 교체 · STAT class4~9 슬라이드 재게시(9/14)·Excel AI 자료(9/15) 를 자료 맵에",
          "en": "🧹 **Housekeeping** — the LGST topic-submission item (Sep 16) is retired and the presentation card now says \"submitted, professor has replied\" · the first \"Prepare\" card now covers the Sep 20 P3 and Career Reps deadlines and the Hyatt booking check · the Sep 11–12 timetable is replaced by Sep 25–26 · STAT class4–9 slides re-posted (Sep 14) and the AI-with-Excel materials (Sep 15) added to the Canvas map",
          "cn": "🧹 **整理** — LGST 主题提交(9/16)条目已过期撤下,展示卡片改为\"已提交·教授已回复\" · 「课前准备」首卡改为 9/20 P3·Career Reps 截止与 Hyatt 预订确认 · 9/11–12 课表换为 9/25–26 · STAT class4~9 幻灯片重发(9/14)与 Excel AI 资料(9/15)加入资料地图"
        }
      ]
    },
    {
      "date": "2026-09-13",
      "items": [
        {
          "kr": "🗺 **오른쪽 위에 「WEMBA52 Journey」 버튼이 생겼습니다** — 6개 텀 여정 위에 \"here\" 화살표로 지금(Term 2) 위치를 표시한 손그림 버튼. 누르면 1학기(회계·미시·Management)와 2학기(거시·통계·LGST)의 여섯 코어 과목이 **서로 어떻게 연결되는지** 보여주는 한 장짜리 지도가 **같은 화면 안에서** 열립니다(대시보드 언어를 따라 한·영·중). 아래 Term 진행 표시는 텀이 바뀔 때마다 갱신합니다",
          "en": "🗺 **New \"WEMBA52 Journey\" button at the top right** — a hand-drawn six-term path with a \"here\" arrow marking where we are (Term 2). It opens, **inside the same page**, a one-page map of **how the six core courses connect**: Term 1 (Accounting, Micro, Management) and Term 2 (Macro, Statistics, LGST). Follows the dashboard language (KR/EN/CN); the term progress strip is updated each term",
          "cn": "🗺 **右上角新增「WEMBA52 Journey」按钮** — 手绘六学期路径,以 \"here\" 箭头标出当前位置(第二学期)。点击打开一页地图,**在同一页面内**展示第一学期(会计·微观·Management)与第二学期(宏观·统计·LGST)**六门核心课如何相互关联**。随仪表板语言切换(韩/英/中),Term 进度条每学期更新"
        },
        {
          "kr": "📌 **「지금 준비가 필요한 것」을 9/25–26 주말 기준으로 다시 짰습니다** — 이번 주 세팅(JMP 19 + Legacy Control Chart · LockDown 연습퀴즈 · GMC 9/14 · P3 9/20), **STAT Quiz 1(9/19 21:00 → 9/24) · HW1(9/25, Canvas 확정)**, **LGST 리딩 8편 체크리스트(Quiz #2 범위)**, **FNCE Quiz #2(열림 → 10/4) + 중간 준비 5종**",
          "en": "📌 **\"Prepare before class\" is rebuilt around the Sep 25–26 weekend** — this week's setup (JMP 19 with Legacy Control Chart, the LockDown practice quiz, GMC Sep 14, P3 Sep 20), **STAT Quiz 1 (Sep 19, 9 PM → Sep 24) and HW1 (Sep 25, confirmed on Canvas)**, the **eight-reading LGST checklist (Quiz #2 scope)**, and **FNCE Quiz #2 (open → Oct 4) plus a five-step midterm prep**",
          "cn": "📌 **「课前准备」已按 9/25–26 周末重排** — 本周设置(JMP 19 + Legacy Control Chart · LockDown 练习测验 · GMC 9/14 · P3 9/20)、**STAT Quiz 1(9/19 21:00 → 9/24)· HW1(9/25,Canvas 确认)**、**LGST 8篇阅读清单(Quiz #2 范围)**、**FNCE Quiz #2(已开放 → 10/4)+ 期中五步准备**"
        },
        {
          "kr": "📝 **FNCE 중간고사 상세** — **10/8(목) 10:00 PT · 약 90분** · 객관식 ~30 + 에세이 1~2 · 손글씨 1장 · 재응시 없음 · 기말이 더 좋으면 중간 드롭 · Practice Midterm + 정답, Quiz 1 정답이 Files 에 · **녹화 정책 신설(9/12 확정 실라버스)**: 결석자만 제공, 전체 공개는 10/5 · 12/1 · 촬영·개인 녹음 금지 재확인",
          "en": "📝 **FNCE midterm details** — **Thu Oct 8, 10 AM PT, about 90 minutes** · roughly 30 MC plus one or two essays · one handwritten sheet · no retakes · the midterm is dropped if the final is better · the practice midterm with its key and the Quiz 1 key are in Files · **new recording policy in the Sep 12 final syllabus**: excused absences only, everyone on Oct 5 and Dec 1, no photos or personal recordings",
          "cn": "📝 **FNCE 期中详情** — **10/8(周四)10:00 PT,约90分钟** · 约30道选择 + 1~2道论述 · 手写笔记一张 · 不得重考 · 期末更好则舍弃期中 · 模拟期中与答案、Quiz 1 答案在 Files · **录像政策新增(9/12 最终版大纲)**:仅限获准缺席者,10/5·12/1 全体公开,禁止拍照与个人录音"
        },
        {
          "kr": "📊 **STAT Class 1–2 에서 확정된 것** — HW1 **9/25 23:59 PT**(팀 PDF 1개, 4~6쪽) · Quiz 1 **9/19 21:00 → 9/24 23:59**(생성 AI 금지) · 세팅 3종(JMP 19 + Legacy Control Chart · data zip · Lecture Recall) · TA Albert · **교수가 예고한 시험 포인트**(n = 배치 크기 · UCL/LCL 손계산 · S chart 미출제 · VaR·Empirical Rule 그대로 · JMP 출력 해석형) · Files 의 `BBS_All_Assignments.pdf`·`NormalQuantilePics.pdf` · 9/25 Class 3 는 슬라이드 20–34 + BBS 6–7 부터",
          "en": "📊 **Confirmed in STAT Classes 1–2** — HW1 **Sep 25, 11:59 PM PT** (one team PDF, 4–6 pages) · Quiz 1 **Sep 19, 9 PM → Sep 24, 11:59 PM** (no generative AI) · three setup items (JMP 19 with Legacy Control Chart, the data zip, Lecture Recall) · TA Albert · **exam points he flagged** (n = batch size, UCL/LCL by hand, no S-chart limits, VaR and the Empirical Rule as is, JMP-output questions) · `BBS_All_Assignments.pdf` and `NormalQuantilePics.pdf` in Files · Class 3 on Sep 25 starts with slides 20–34 and BBS Ch. 6–7",
          "cn": "📊 **STAT Class 1–2 确认事项** — HW1 **9/25 23:59 PT**(每组一份 PDF,4~6页)· Quiz 1 **9/19 21:00 → 9/24 23:59**(禁生成式 AI)· 3项设置(JMP 19 + Legacy Control Chart · data zip · Lecture Recall)· 助教 Albert · **教授预告的考点**(n = 批量大小 · 手算 UCL/LCL · 不考 S 图 · VaR 与经验法则原样出题 · JMP 输出解读型)· Files 中的 `BBS_All_Assignments.pdf`·`NormalQuantilePics.pdf` · 9/25 Class 3 从幻灯片 20–34 + BBS 6–7 开始"
        },
        {
          "kr": "⚖️ **LGST 카드에 실라버스 v2 의 수업 규칙과 남은 4세션 로드맵을 넣었습니다** — 전자기기 전면 금지(reMarkable 예외) · 콜드콜·명패 · 3회 결석 시 드롭 권고 · 9/25–26 리딩 8편과 10/9–10 리딩 4편이 Quiz #2 마감과 조별 발표 항목에도 들어갔습니다 · 9/25 네트워킹 워크샵 **17:15–19:15 Room 660** · **10/9 McNulty Sponsorship 워크샵 16:15–17:45** 추가",
          "en": "⚖️ **The LGST card now carries the syllabus v2 class rules and the roadmap for the remaining four sessions** — no electronics (reMarkable excepted), cold calls and name cards, drop if you miss three · the eight Sep 25–26 readings and four Oct 9–10 readings also appear under the Quiz #2 deadline and the group presentation · Sep 25 networking workshop **5:15–7:15 PM, Room 660** · **Oct 9 McNulty Sponsorship workshop, 4:15–5:45 PM** added",
          "cn": "⚖️ **LGST 卡片加入大纲 v2 的课堂规则与剩余4节路线图** — 全面禁用电子设备(reMarkable 除外)· 点名提问与名牌 · 缺席3次建议退课 · 9/25–26 的8篇与 10/9–10 的4篇阅读也列入 Quiz #2 截止与小组展示条目 · 9/25 社交工作坊 **17:15–19:15 Room 660** · 新增 **10/9 McNulty Sponsorship 工作坊 16:15–17:45**"
        },
        {
          "kr": "🧹 **정리** — Canvas 맵의 \"FNCE·MKTG 미개설\" 행을 FNCE 실제 구조(Files·Quizzes·Discussion Board·TA 오피스아워)로 교체 · FNCE 8/28 강의실 포인트 삭제 · STAT \"9/11 개강 전 주문\" 문구를 \"10/8 Class 5 부터 사용\" 으로 · 지난 항목(FNCE 리뷰세션 9/12 · STAT 면제시험 9/11)은 자동 소멸 · 상단 섹션 배정 카드는 내렸습니다(명단은 Canvas ▸ Cohort Communication ▸ Files) · 지난 마감 3건과 8/28–29 일정표는 데이터에서 제거 · NEW 배지는 이번 갱신분에만 · 블록위크 잔여석은 8/23 기준임을 명시",
          "en": "🧹 **Housekeeping** — the \"FNCE and MKTG not open\" row in the Canvas map is replaced with the real FNCE layout (Files, Quizzes, Discussion Board, TA office hours) · the Aug 28 FNCE classroom note is gone · the STAT \"order before Sep 11\" line now reads \"first used in Class 5 on Oct 8\" · past items (FNCE review session Sep 12, STAT waiver exam Sep 11) retire automatically · the section-assignment card at the top is retired (the roster stays in Canvas ▸ Cohort Communication ▸ Files) · three past deadlines and the Aug 28–29 timetable are removed from the data · NEW badges now mark only this update · block-week seat counts are labelled as of Aug 23",
          "cn": "🧹 **整理** — Canvas 地图中「FNCE·MKTG 未开放」一行改为 FNCE 实际结构(Files·Quizzes·Discussion Board·助教答疑)· 删除 FNCE 8/28 教室信息 · STAT「9/11 开课前下单」改为「10/8 Class 5 开始使用」· 过期条目(FNCE 复习课 9/12 · STAT 免修考试 9/11)自动消失 · 顶部分班卡片已撤下(名单仍在 Canvas ▸ Cohort Communication ▸ Files) · 删除3项过期截止与 8/28–29 课表数据 · NEW 标记仅限本次更新 · Block Week 余位注明为 8/23 数据"
        }
      ]
    },
    {
      "date": "2026-09-11",
      "items": [
        {
          "kr": "📄 **STAT 6130 실라버스(v1)를 대시보드에 전부 반영했습니다** — 배점(퀴즈10·숙제30·중간25·기말35), **closed book + LockDown 브라우저**, 퀴즈 AI 금지·숙제 AI 허용, **10회 수업 로드맵과 리딩**, 퀴즈 공개→마감 창, **중간 범위 BBS~Ch.10 · 기말 BAUR만**. ⚠️ **Canvas 마감과 실라버스 날짜가 하루 어긋나는 4건**(Quiz 2·HW2·HW3·HW4)은 Canvas 를 기준으로 두고 실라버스 날짜를 병기했습니다",
          "en": "📄 **The STAT 6130 syllabus (v1) is now fully on the dashboard** — grading (quizzes 10, homework 30, midterm 25, final 35), **closed-book + LockDown Browser**, no AI on quizzes but allowed on homework, the **ten-class roadmap with readings**, quiz open/close windows, **midterm through BBS Ch. 10, final BAUR only**. ⚠️ **Four items where Canvas and the syllabus differ by a day** (Quiz 2, HW2, HW3, HW4) keep the Canvas time with the syllabus date alongside",
          "cn": "📄 **STAT 6130 大纲(v1)已全部反映到仪表板** — 评分(测验10·作业30·期中25·期末35)、**闭卷 + LockDown 浏览器**、测验禁 AI·作业可用 AI、**十次课路线图与阅读**、测验开放→截止窗口、**期中至 BBS 第10章·期末仅 BAUR**。⚠️ **Canvas 与大纲相差一天的4项**(Quiz 2·HW2·HW3·HW4)以 Canvas 为准并并列大纲日期"
        },
        {
          "kr": "🗓 **FNCE 6130 학기 로드맵 추가** — 주말별 강의 주제(L1–17), **10/8 중간·12/4 기말·12/5 Fed Challenge**, 11/7 게스트 Sylvain Leduc(FRB SF), 퀴즈 2~4 공개→마감 창(best 3 of 4). ⚠️ **10/8(목)과 12/4(금)은 FNCE 시험과 STAT 수업이 같은 날**입니다",
          "en": "🗓 **Added the FNCE 6130 term roadmap** — weekend-by-weekend lecture topics (L1–17), **midterm Oct 8, final Dec 4, Fed Challenge Dec 5**, guest Sylvain Leduc of FRB SF on Nov 7, and quiz 2–4 windows (best 3 of 4). ⚠️ **Thu Oct 8 and Fri Dec 4 put an FNCE exam and a STAT class on the same day**",
          "cn": "🗓 **新增 FNCE 6130 学期路线图** — 各周末讲座主题(L1–17)、**10/8 期中·12/4 期末·12/5 Fed Challenge**、11/7 嘉宾 Sylvain Leduc(旧金山联储)、测验2~4 窗口(4取3)。⚠️ **10/8(周四)与 12/4(周五)FNCE 考试与 STAT 上课同日**"
        },
        {
          "kr": "📋 **공식 섹션 배정(9/9 Canvas)을 상단 카드에 올렸습니다** — 38명 + 38명 공식 명단이 8월 추정 명단을 대체합니다. 9/26 이후 자동 소멸",
          "en": "📋 **The official section assignments (Canvas, Sep 9) are now in the top card** — the 38 + 38 official roster replaces the August estimate. The card retires after Sep 26",
          "cn": "📋 **正式分班(Canvas 9/9)已置于顶部卡片** — 38 + 38 正式名单取代八月推测名单。9/26 后自动消失"
        },
        {
          "kr": "🍽️ **행사 4건 추가** — Term 2 오프캠퍼스 디너 **10/8 · 12/4**(Greenphire $120, 안내 9월 말), **10/9 Festival of Lights** 디너+Hyatt 댄스 파티, **P3 등록 마감 9/20**(10/19–11/17 월·화 저녁 5주)",
          "en": "🍽️ **Four events added** — Term 2 off-campus dinners on **Oct 8 and Dec 4** ($120 Greenphire credit, instructions late September), the **Oct 9 Festival of Lights** dinner and Hyatt dance party, and the **P3 registration deadline Sep 20** (five weeks of Mon/Tue evenings, Oct 19 – Nov 17)",
          "cn": "🍽️ **新增4项活动** — 第二学期校外晚餐 **10/8·12/4**(Greenphire $120,九月底说明)、**10/9 排灯节**晚餐+Hyatt 舞会、**P3 报名截止 9/20**(10/19–11/17 周一·周二晚共五周)"
        },
        {
          "kr": "🌐 **영어·중국어로 보면 한국어가 섞여 나오던 문제를 고쳤습니다** — 블록위크 상태줄 9개, 시간표의 `종일`·`예약제`, Canvas 맵의 `Course Match` 항목이 번역 없이 한국어로만 나오고 있었습니다. 12곳을 3개 언어로 채웠습니다",
          "en": "🌐 **Fixed Korean text leaking into the English and Chinese views** — nine block-week status lines, the `All day` and `By appt.` rows in the schedule, and the `Course Match` row in the Canvas map were rendering in Korean only. All twelve now carry all three languages",
          "cn": "🌐 **修复了英文与中文视图中混入韩文的问题** — Block Week 状态行9处、课表中的`全天`·`预约制`、Canvas 地图中的 `Course Match` 此前仅显示韩文。12处均已补齐三种语言"
        },
        {
          "kr": "📌 **「지금 준비가 필요한 것」을 이번 주말 두 세션 기준으로 정리했습니다** — 마감된 FNCE Quiz #1 카드는 내렸고, **STAT 면제시험은 Craig 사전 조율이 필요**하다는 점을 넣었습니다. ⚠️ **LGST 리딩 8건은 9/25–26 용**이라 그 구간이 되면 다시 올리겠습니다",
          "en": "📌 **Rebuilt \"Prepare before class\" around this weekend's two sessions** — the closed FNCE Quiz #1 card is gone, and the **STAT waiver exam now notes that you must coordinate with Craig first**. ⚠️ **The eight LGST readings are for Sep 25–26** and will return here for that window",
          "cn": "📌 **「现在需要准备的」已按本周末两节课重新整理** — 已下架截止的 FNCE Quiz #1,并补充**STAT 免修考试须事先与 Craig 协调**。⚠️ **LGST 的8篇阅读用于 9/25–26**,届时会再次列出"
        },
        {
          "kr": "🔢 **LGST 6420(Accountable AI) 대기 인원 표기 정정** — 언어에 따라 41명/42명으로 갈려 있어 **42명**으로 통일했습니다",
          "en": "🔢 **Corrected the LGST 6420 (Accountable AI) waitlist figure** — it read 41 in some languages and 42 in others; it is now **42** everywhere",
          "cn": "🔢 **修正 LGST 6420(Accountable AI)候补人数** — 各语言版本此前为41/42不一,现统一为 **42人**"
        }
      ]
    },
    {
      "date": "2026-09-03",
      "items": [
        {
          "kr": "🔴 **LGST 조별 발표 지침이 배포됐습니다 — 발표는 10/9–10/10.** Feinstein 교수가 9/3 메일로 `Group Project Instructions Fall 26.docx` 를 보냈습니다. **Canvas 과제 목록에는 아직 없으니** 메일을 따로 보관해 두세요. 10/8 FNCE 중간고사·STAT Quiz 2 와 같은 주라 **10월 둘째 주가 최대 고비**입니다",
          "en": "🔴 **LGST group presentation instructions are out — presentations are Oct 9–10.** Prof. Feinstein emailed `Group Project Instructions Fall 26.docx` on Sep 3. **It is not on the Canvas assignment list yet**, so keep the email. It shares a week with the FNCE midterm and STAT Quiz 2 on Oct 8, making **the second week of October the crunch**",
          "cn": "🔴 **LGST 小组展示指引已发布 — 展示为 10/9–10/10。** Feinstein 教授于 9/3 邮件发送 `Group Project Instructions Fall 26.docx`。**Canvas 作业列表中尚无**,请保存邮件。与 10/8 的 FNCE 期中、STAT Quiz 2 同周,**十月第二周为最大关口**"
        },
        {
          "kr": "🔴 **Winter GMC 지원이 9/14 에 마감됩니다.** 포털은 `wharton-sa.terradotta.com` 이고, ⭐ **좌측 필터 「Open to」에서 `WEMBA28` + `WEMBAW28` 를 선택해야** 지원 가능한 과정이 보입니다. **우리 코호트는 Vietnam** 이 열려 있고 **Brazil·Finance in UAE 는 1/15 수업과 겹쳐 막혀 있습니다.** 미국 내 과정은 없습니다. 리더십 벤처(설명회 9/8·마감 9/14)도 같은 포털·같은 필터이며 **GMC 와는 별개 트랙**입니다 (Antarctica Trekking 등). ⭐ **여러 곳에 동시 지원해 두고 합격 후 고르는 방식이 가능**합니다",
          "en": "🔴 **Winter GMC applications close Sep 14.** The portal is `wharton-sa.terradotta.com`, and ⭐ **you must select `WEMBA28` and `WEMBAW28` under \"Open to\" in the left filter** to see what you can apply to. **Vietnam is open to our cohort**; **Brazil and Finance in UAE are blocked by the Jan 15 class.** There are no US based options. Leadership Ventures (info session Sep 8, deadline Sep 14) use the same portal and filters and are a **separate track** (Antarctica Trekking and others). ⭐ **You can apply to several and pick after the acceptances**",
          "cn": "🔴 **冬季 GMC 报名 9/14 截止。** 入口为 `wharton-sa.terradotta.com`,⭐ **须在左侧筛选「Open to」中选择 `WEMBA28` 与 `WEMBAW28`** 才能看到可申请课程。**本班可申请 Vietnam**;**Brazil 与 Finance in UAE 因 1/15 上课日冲突而关闭。** 无美国境内课程。领导力探险(说明会 9/8、截止 9/14)使用同一入口与筛选,且**属不同轨道**(如 Antarctica Trekking)。⭐ **可同时申请多个,录取后再择一**"
        },
        {
          "kr": "📄 **미시(Econ) 최종 성적이 Path@Penn 에 게시**됐습니다 (9/3). **Canvas 가 아닙니다.** 그리고 ⚠️ **지난 학기 수업 녹화본이 전부 삭제**됐습니다 — 회계·미시 포함 전 과목입니다",
          "en": "📄 **Final Econ grades are posted on Path@Penn** (Sep 3), **not on Canvas.** Also ⚠️ **all recordings from last term have been removed**, accounting and micro included",
          "cn": "📄 **微观经济最终成绩已发布于 Path@Penn**(9/3),**并非 Canvas。** 另外 ⚠️ **上学期全部课程录像已被删除**,含会计与微观"
        }
      ]
    },
    {
      "date": "2026-09-02",
      "items": [
        {
          "kr": "🔴 **FNCE 퀴즈 규칙 변경 — 시도 3회 · 최고점 반영 · 정오답 확인 가능.** 8/29 수업 중 교수가 발표했고 Canvas 설정도 이미 바뀌어 있습니다. **Quiz #1 은 8/30 에 이미 열렸고 9/10(목) 23:59 PT 마감**입니다. 1차를 그냥 풀어보고 오답을 확인한 뒤 2·3차를 보시면 됩니다",
          "en": "🔴 **FNCE quiz rules changed — three attempts, highest score counts, and correct answers are visible.** Announced in the Aug 29 class and already reconfigured on Canvas. **Quiz #1 opened Aug 30 and is due Thu Sep 10, 11:59 PM PT.** Take attempt 1 cold, review the misses, then attempt 2 and 3",
          "cn": "🔴 **FNCE 测验规则变更 — 可考3次 · 取最高分 · 可查看对错。** 教授于 8/29 课上宣布,Canvas 设置已同步更改。**Quiz #1 已于 8/30 开放,9/10(周四)23:59 PT 截止。** 建议先裸考一次,查看错题后再考第2、3次"
        },
        {
          "kr": "📄 **여름 과목 채점본이 올라오는 중인데 알림이 가지 않습니다.** 과목이 past 로 내려가면서 메일이 발송되지 않으니 **Canvas ▸ All Courses ▸ Past Enrollments ▸ 과목 ▸ Grades** 에서 직접 확인하세요. 채점본은 기말 항목의 **코멘트**에 첨부돼 있습니다",
          "en": "📄 **Summer course grades are being posted, but without notifications.** Once a course moves to past enrollments no email goes out, so check **Canvas ▸ All Courses ▸ Past Enrollments ▸ course ▸ Grades** yourself. The marked-up copy is attached as a **comment** on the final",
          "cn": "📄 **暑期课程成绩正在公布,但不会发送通知。** 课程移至 past 后不再发邮件,请自行前往 **Canvas ▸ All Courses ▸ Past Enrollments ▸ 课程 ▸ Grades** 查看。批改稿附于期末项目的**评论**中"
        },
        {
          "kr": "📋 **FNCE 시험 형식이 공개됐습니다** — **3분의 2 ~ 4분의 3이 객관식** + 짧은 서술. 방향 판단(increase/decrease/appreciate/depreciate)과 숫자 대입이 중심이고 거대 모형 풀이는 없습니다. 다만 교수가 **\"진짜 어려움은 강의들을 연결하는 데서 온다\"** 고 경고했습니다",
          "en": "📋 **The FNCE exam format is known** — **two-thirds to three-quarters multiple choice** plus short essay, centred on direction calls (increase / decrease / appreciate / depreciate) and plugging in numbers, with no large model derivations. But he warned that **\"the real challenge comes from linking the lectures\"**",
          "cn": "📋 **FNCE 考试形式已公布** — **三分之二至四分之三为选择题**,另有简答,重在方向判断(increase/decrease/appreciate/depreciate)与代入数字,不考大型模型推导。但教授提醒 **\"真正的挑战来自把各讲串联起来\"**"
        },
        {
          "kr": "🧑‍🏫 **매크로 TA 오피스아워는 Q&A 형식입니다** (월 18–19시 · 화 20–21시 PT, Zoom). 미시 TA 처럼 보충 강의나 문제풀이를 해주지 않고 질문을 받는 자리이며, **참석자가 적으면 사실상 1:1** 입니다. 🎧 그리고 Landry 교수가 말한 팟캐스트는 **Marketplace 금요일 랩업**(10~15분)입니다",
          "en": "🧑‍🏫 **The macro TA sessions are Q&A** (Mon 6–7 PM, Tue 8–9 PM PT, Zoom). Unlike the micro TA there is no supplementary lecture or problem set walk-through, and **with low turnout it is effectively one on one**. 🎧 The podcast Landry referred to is the **Friday wrap-up on Marketplace** (10–15 minutes)",
          "cn": "🧑‍🏫 **宏观经济助教答疑为问答形式**(周一18–19点、周二20–21点 PT,Zoom)。不同于微观助教,不提供补充讲课或习题讲解,**人少时近似一对一**。🎧 Landry 教授所指播客为 **Marketplace 周五总结**(10~15分钟)"
        },
        {
          "kr": "⚠️ **LGST 는 조 편성 · Final Paper · Quiz #2 가 아직 Canvas 에 없습니다.** 지금 비어 보이는 것이 최종이 아닐 수 있습니다 — 동기 제보로, 여름 ACCT 교수가 중간고사 이후에 퀴즈 1개와 팀 케이스 1개를 나중에 추가한 사례가 있었습니다",
          "en": "⚠️ **LGST has not posted groups, the final paper or Quiz #2 on Canvas yet.** What looks empty now may not be final — a classmate noted that the summer ACCT professor added a quiz and a team case after the midterm",
          "cn": "⚠️ **LGST 的分组、期末论文与 Quiz #2 尚未在 Canvas 公布。** 目前的空白未必是最终状态 — 有同学提到暑期 ACCT 教授曾在期中后追加一次测验与一个小组案例"
        }
      ]
    },
    {
      "date": "2026-08-29",
      "items": [
        {
          "kr": "🔴 **10월 주말이 3일입니다 — 목요일에 캠퍼스를 가셔야 합니다.** FNCE 실라버스가 10월을 **\"WEEKEND OF OCTOBER 8-9\"** 로 잡고 있고 **10/8(목)에 중간고사**를 봅니다. 여기에 LGST 종강·조별발표가 10/9–10 이라 **10/8–10 사흘**이 됩니다. 회사 일정을 지금 비워두세요",
          "en": "🔴 **The October weekend is three days, and one of them is a Thursday.** The FNCE syllabus labels it the **\"weekend of October 8-9\"** with the **midterm on Thursday Oct 8**, while LGST holds its final sessions and group presentations on Oct 9-10 — so **Oct 8 through 10**. Block the time now",
          "cn": "🔴 **10月上课为三天,且含周四。** FNCE 大纲标为 **\"WEEKEND OF OCTOBER 8-9\"**,**10/8(周四)期中考**;LGST 则于 10/9–10 结课并进行分组发表,合计 **10/8–10 三天**。请尽早空出行程"
        },
        {
          "kr": "📐 **FNCE 첫 수업 슬라이드를 받아 전사와 대조했습니다.** 미국 GDP **$32.5조(1인당 약 $95k)** · 실질 GDP 기준연도 **2017 chained** · 소비 **GDP의 68%** · 유가 10% 지속 상승 → 헤드라인 **+0.5%p** 확정. ⚠️ 다만 **CPI 주거 비중의 정확한 숫자는 슬라이드에 없습니다** — 답안에 수치를 쓰지 마세요",
          "en": "📐 **Pulled the FNCE slides and checked them against the transcript.** Confirmed: US GDP **$32.5tn (about $95k per person)**, real GDP in **2017 chained dollars**, consumption at **68% of GDP**, and a sustained 10% oil price rise adding **0.5pp** to headline inflation. ⚠️ The **exact CPI housing weight is not in the slides** — do not put a number on it in an exam answer",
          "cn": "📐 **已取得 FNCE 首堂课幻灯片并与录音逐条核对。** 确认:美国 GDP **32.5万亿美元(人均约9.5万)**、实际GDP以 **2017 chained** 为基年、消费占 **GDP的68%**、油价持续上涨10%推升整体通胀 **0.5个百分点**。⚠️ 但 **CPI 住房权重的具体数字幻灯片中没有** — 答题时勿写数字"
        },
        {
          "kr": "🎓 **첫 수업 두 개 정독 완료 — 실라버스에 없던 것들이 나왔습니다.** FNCE 는 시험을 **Respondus Lockdown Browser** 로 치르고 **퀴즈 4회 중 best 3**만 반영합니다. **Fed Challenge(10%)가 12/5** 로 확인돼 마감에 넣었고, **9/12 리뷰세션에서 Practice Midterm 을 배포**한다는 예고도 추가했습니다",
          "en": "🎓 **Read through both first sessions, and details absent from the syllabus surfaced.** FNCE exams run on the **Respondus Lockdown Browser**, and only the **best 3 of 4 quizzes** count. The **Fed Challenge (10%) is confirmed for Dec 5** and has been added to the deadlines, along with the **practice midterm handed out at the Sep 12 review session**",
          "cn": "🎓 **两门首堂课已通读,出现了大纲上没有的信息。** FNCE 考试使用 **Respondus Lockdown Browser**,**测验取4次中最佳3次**。已确认 **Fed Challenge(10%)于 12/5**,并加入截止列表,另补充 **9/12 复习课发放模拟期中**"
        },
        {
          "kr": "📝 **LGST 퀴즈 형식이 확정됐습니다** — **3~4문항**, 객관식 또는 단답 2~3문장. 교수가 딱 하나 못박은 것은 **저자명과 제목 암기**이고, 세부 사실은 묻지 않는다고 했습니다. ⚠️ 그리고 **조별 발표의 조는 교수가 배정**합니다(자율 편성 아님)",
          "en": "📝 **The LGST quiz format is now known** — **three to four questions**, multiple choice or short answers of two to three sentences. The one thing he insisted on is **knowing author names and titles**; he does not ask for factual detail. ⚠️ Also, **the professor assigns the presentation groups** — they are not self-selected",
          "cn": "📝 **LGST 测验形式已确认** — **3~4题**,选择题或2~3句简答。教授唯一强调的是**记住作者姓名与标题**,不考细节。⚠️ 另外**分组由教授指定**,并非自由组队"
        },
        {
          "kr": "🎯 **Innovation 대기 인원이 74명에서 70명으로 줄었습니다.** 🏥 그리고 **헬스케어 전공·집중을 고려하는 분**은 9/2 까지 이메일하면 9/11–12 주말에 열리는 Deputy Vice Dean 피드백 세션에 초대받습니다 (관심자만 해당)",
          "en": "🎯 **The Innovation waitlist shrank from 74 to 70.** 🏥 Separately, **anyone considering a Healthcare Management major or concentration** can email by Sep 2 to be invited to a feedback session with the Deputy Vice Dean on the Sep 11–12 weekend (only if interested)",
          "cn": "🎯 **Innovation 候补人数由74人减至70人。**🏥 另外,**有意主修或辅修医疗管理者**可在 9/2 前发邮件,以受邀参加 9/11–12 周末的副院长反馈座谈(仅限有兴趣者)"
        },
        {
          "kr": "🔴 **FNCE 6130 실라버스 전문 확인 · 학기 전체 일정 5건 추가** — Quiz #2(10/4) · **중간 10/8(목)** · Quiz #3(11/5) · Quiz #4(11/29) · **기말 12/4(금)**. Quiz #1 외에는 아직 Canvas 에 등록되지 않아 실라버스 기준으로 넣었습니다",
          "en": "🔴 **Read the full FNCE 6130 syllabus and added five term dates** — Quiz #2 (Oct 4), **midterm Thu Oct 8**, Quiz #3 (Nov 5), Quiz #4 (Nov 29) and the **final on Fri Dec 4**. Only Quiz #1 is on Canvas so far; the rest come from the syllabus",
          "cn": "🔴 **已通读 FNCE 6130 大纲,新增全学期 5 个节点** — Quiz #2(10/4)· **期中 10/8(周四)**· Quiz #3(11/5)· Quiz #4(11/29)· **期末 12/4(周五)**。目前仅 Quiz #1 在 Canvas 上,其余依大纲录入"
        },
        {
          "kr": "💻 **FNCE 시험은 대면인데 Canvas 로 온라인 시행입니다 — 노트북을 꼭 가져가세요** — 다른 과목과 반대라 헷갈리기 쉬운 지점입니다. 대신 **클로즈드북**이고 손글씨 단면 1장과 계산기만 허용, ⚠️ **아이패드로 만든 노트는 금지**입니다",
          "en": "💻 **FNCE exams are in person but administered online through Canvas — bring a laptop** — the opposite of most other courses, so easy to get wrong. They are **closed-book**: one single-sided handwritten sheet and a calculator only, and ⚠️ **notes made on an iPad are not allowed**",
          "cn": "💻 **FNCE 考试线下参加但通过 Canvas 在线进行 — 务必携带笔记本电脑** — 与其他课程相反,极易搞混。考试为**闭卷**,仅可带单面手写笔记一张与计算器,⚠️ **禁止用 iPad 制作的笔记**"
        },
        {
          "kr": "🤖 **FNCE 퀴즈는 생성형 AI 와 팀 협업이 명시적으로 허용됩니다** — 실라버스에 *\"답이 아니라 힌트를 물어라, 시험장에는 AI 가 없다\"* 는 단서가 붙어 있습니다. 수업 중 노트북 금지 조항은 **없습니다**",
          "en": "🤖 **FNCE quizzes explicitly permit generative AI and team collaboration** — with the caveat *\"ask for a hint, not the answer; you will not have AI in the exam.\"* There is **no** in-class laptop ban",
          "cn": "🤖 **FNCE 测验明确允许生成式 AI 与团队协作** — 附带说明:*\"询问提示而非答案;考试时不会有 AI。\"* 课堂**没有**笔记本电脑禁令"
        },
        {
          "kr": "⚠️ **FNCE 는 결석 4회 초과 시 사유 불문 낙제** · 시험은 중간 1 : 기말 2 배점에서 최저 1개를 버리며, 그래서 **중간 재응시·일정 변경이 없습니다**",
          "en": "⚠️ **FNCE fails you after four absences**, excused or not · exams weight the midterm 1 : final 2 with the lowest of three dropped, which is why **no midterm retake or rescheduling exists**",
          "cn": "⚠️ **FNCE 缺席超过四次即不及格**(无论理由)· 考试按期中 1 : 期末 2 计权并舍弃最低一项,因此**不设期中重考或改期**"
        }
      ]
    },
    {
      "date": "2026-08-27",
      "items": [
        {
          "kr": "🔴 **STAT 6130 학기 전체 일정이 공개됐습니다** — Canvas 에 **12개 항목**이 한꺼번에 떴습니다. Homework 1~4 · Quiz 1~5 · 중간(36점) · 기말(36점). ⚠️ **Homework 4 가 100점으로 이 과목 최대 항목**이고 **12/23 마감**이라 연말과 겹칩니다",
          "en": "🔴 **STAT 6130 posted its full term schedule** — **twelve items** appeared on Canvas at once: Homework 1 to 4, Quiz 1 to 5, a 36-point midterm and a 36-point final. ⚠️ **Homework 4 is worth 100 points, the largest single item**, and it is **due Dec 23**, right into the holidays",
          "cn": "🔴 **STAT 6130 全学期安排已公布** — Canvas 上一次性出现 **12 项**:Homework 1~4 · Quiz 1~5 · 期中(36分)· 期末(36分)。⚠️ **Homework 4 达100分,为本课单项最高**,且 **12/23 截止**,与年末重叠"
        },
        {
          "kr": "⏰ **마감 목록에 D-30 접기를 넣었습니다** — 항목이 27건으로 늘어 이번 주말 마감이 묻히지 않도록, 기본은 **30일 이내만** 보여주고 나머지는 '학기 전체 보기'로 펼칩니다",
          "en": "⏰ **The deadline list now folds at D-30** — with 27 items, the near-term ones were getting buried. By default only the **next 30 days** show; the rest open under 'Show the rest of the term'",
          "cn": "⏰ **截止列表新增 D-30 折叠** — 条目已达27项,为避免近期截止被淹没,默认仅显示**30天内**,其余点击「查看本学期全部」展开"
        },
        {
          "kr": "✅ **FNCE 6130 Canvas 오픈 (8/26) · 이번 주말 준비물 없음** — Landry 교수 원문: *\"There is nothing you need to prepare or complete before our first class this weekend.\"* 다만 **Quiz #1 이 9/10(목) 23:59 PT 마감**으로 이미 올라와 있습니다",
          "en": "✅ **FNCE 6130 opened on Canvas (Aug 26) with nothing to prepare** — Professor Landry: *\"There is nothing you need to prepare or complete before our first class this weekend.\"* That said, **Quiz #1 is already posted, due Thu Sep 10, 11:59 PM PT**",
          "cn": "✅ **FNCE 6130 已于 8/26 上线,本周末无需准备** — Landry 教授原文:*\"There is nothing you need to prepare or complete before our first class this weekend.\"* 但 **Quiz #1 已发布,9/10(周四)23:59 PT 截止**"
        },
        {
          "kr": "💻 **STAT 퀴즈는 Respondus LockDown Browser 가 필요합니다** — Canvas 에 연습용 퀴즈가 있으니 **시험 전에 미리 설치하고 한 번 돌려보세요.** 당일 설치하려다 시간을 버리는 경우가 많습니다",
          "en": "💻 **STAT quizzes require the Respondus LockDown Browser** — there is a practice quiz on Canvas, so **install it and try it before the real thing.** Installing on the day is where people lose time",
          "cn": "💻 **STAT 测验需要 Respondus LockDown Browser** — Canvas 上有练习测验,请**提前安装并试做一次**。当天临时安装最容易耽误时间"
        },
        {
          "kr": "🧥 **플리스 재킷 수령** — 금 8/28 **08:30~09:25 Room 660** · 금요일 오전 수업 쉬는 시간에도 가능합니다",
          "en": "🧥 **Fleece jacket pickup** — Fri Aug 28, **8:30 to 9:25 AM in Room 660**, and also during the Friday morning class break",
          "cn": "🧥 **抓绒外套领取** — 8/28(周五)**08:30~09:25 · Room 660**,周五上午课间亦可"
        },
        {
          "kr": "📌 **WEMBA Career Representatives 지원 마감 9/20** 추가 · **STAT 면제 시험 9/11(금) 첫 수업 시간** 도 마감 목록에 넣었습니다",
          "en": "📌 Added **WEMBA Career Representatives applications, due Sep 20**, and the **STAT waiver exam on Fri Sep 11 during the first class**",
          "cn": "📌 新增 **WEMBA Career Representatives 报名截止 9/20**,以及 **STAT 免修考试(9/11 周五首堂课时间)**"
        }
      ]
    },
    {
      "date": "2026-08-23",
      "items": [
        {
          "kr": "🔴 **LGST 6120 리딩 10편 · Quiz #1 발견** — 실라버스 원문을 열어보니 교수 메일에 없던 내용이 있었습니다. **금 3편 · 토 7편**의 지정 리딩과, **이번 주말 클로즈드북 Quiz #1(배점 10%)**. 최상단 '지금 준비가 필요한 것' 섹션을 새로 만들어 전부 나열했습니다",
          "en": "🔴 **Found ten LGST 6120 readings and Quiz #1** — the syllabus contains what the professor's email did not: **three readings for Friday, seven for Saturday**, plus a **closed-book Quiz #1 this weekend worth 10%**. A new top section, 'Prepare before class', now lists all of them",
          "cn": "🔴 **发现 LGST 6120 十篇阅读与 Quiz #1** — 教学大纲中有教授邮件未提及的内容:**周五三篇、周六七篇**指定阅读,以及**本周末闭卷 Quiz #1(占10%)**。已新增顶部「现在需要准备的」栏目全部列出"
        },
        {
          "kr": "🔄 **구성 개편** — What's New 는 메인에서 빼고 이 업데이트 내역으로만 옮겼습니다 · 액션 체크리스트는 삭제 · 대신 **'지금 준비가 필요한 것'** 을 최상단에 신설했습니다(체크 가능, 각자 브라우저에만 저장)",
          "en": "🔄 **Layout change** — What's New has moved out of the main page into this changelog · the action checklist is gone · in its place, **'Prepare before class'** now sits at the top, with check-off saved in your own browser",
          "cn": "🔄 **版面调整** — What's New 移出主页,仅保留于本更新记录 · 删除行动清单 · 改为顶部新增**「现在需要准备的」**,可勾选,仅存于本人浏览器"
        },
        {
          "kr": "🔄 **Term 2 전면 개편** — Term 1(ACCT·BEPP·MGMT) 데이터를 전부 걷어내고 가을학기 6과목으로 교체 · 과목 카드·마감·수업 주말·Canvas 맵·블록위크를 새로 썼습니다",
          "en": "🔄 **Rebuilt for Term 2** — all Term 1 content (ACCT, BEPP, MGMT) retired and replaced with the six Fall courses · course cards, deadlines, class weekends, the Canvas map and the block-week list are all new",
          "cn": "🔄 **第二学期全面改版** — 移除第一学期(ACCT·BEPP·MGMT)全部内容,替换为秋季六门课 · 科目卡·截止·上课周末·Canvas 地图·Block Week 均已重写"
        },
        {
          "kr": "📅 **가을 수업 주말 8회 확정** — 8/28–29 · 9/11 · 9/25 · 10/9 · 10/23 · 11/6 · 12/4 · 12/18. ⭐ **11/7~12/3 사이 4주가 통째로 빕니다**",
          "en": "📅 **Eight class weekends locked** — Aug 28–29 · Sep 11 · Sep 25 · Oct 8 · Oct 23 · Nov 6 · Dec 4 · Dec 18. ⭐ **A four-week gap opens between Nov 7 and Dec 3**",
          "cn": "📅 **秋季八个上课周末已确定** — 8/28–29 · 9/11 · 9/25 · 10/9 · 10/23 · 11/6 · 12/4 · 12/18。⭐ **11/7~12/3 空出整整四周**"
        },
        {
          "kr": "🔢 **섹션 재편** — Term 2 배정은 Term 1 과 다릅니다. 과목 코드 끝자리가 섹션 번호(Wharton Reports ▸ My Class Lists) · 러닝팀은 유지",
          "en": "🔢 **Sections reshuffled** — Term 2 differs from Term 1. The last digit of each course code is your section (Wharton Reports ▸ My Class Lists) · learning teams stay",
          "cn": "🔢 **分班重编** — 第二学期与第一学期不同。课程代码末位即班号(Wharton Reports ▸ My Class Lists)· 学习小组不变"
        },
        {
          "kr": "⏰ **블록위크 마감을 과목별로 표시했습니다** — Course Match 시스템은 12/19까지 열려 있지만 개별 ADD 마감은 10/5 · 11/23 · 12/7 로 훨씬 앞섭니다. 서울 개최였던 2건은 이미 마감(7/27)됐습니다",
          "en": "⏰ **Block-week deadlines are now marked per course** — Course Match stays open until Dec 19, but individual ADD dates fall on Oct 5, Nov 23 and Dec 7. The two Seoul courses already closed on Jul 27",
          "cn": "⏰ **Block Week 截止已按课标注** — Course Match 开放至 12/19,但各课 ADD 分别为 10/5 · 11/23 · 12/7。首尔两门已于 7/27 截止"
        }
      ]
    }
  ],
  "deadlines": [
    {
      "date": "2026-12-11T09:00",
      "type": "registration",
      "hard": true,
      "title": {
        "kr": "12/14–16 블록위크 ADD 마감 (9 AM PT)",
        "en": "Dec 14–16 block week ADD deadline (9 AM PT)",
        "cn": "12/14–16 Block Week 加课截止(太平洋时间上午9点)"
      },
      "detail": {
        "kr": "학교 Add/Drop 안내 PDF 기준 12/14–16 사이클의 공식 ADD 마감(9 AM PT)이에요 / 가을 마지막 블록위크 / **P/F 와 DROP 마감은 과목별**이라 내 과목의 CMQ(Cohort Communication ▸ Files)와 Course Match 설명줄을 확인하세요 / **모든 날 대면 출석이 필수인 과목**이 있어요",
        "en": "The official ADD deadline for the Dec 14–16 cycle (9 AM PT), per the school Add/Drop PDF / the last fall block week / **P/F and DROP deadlines differ by course**, so check your course's CMQ (Cohort Communication ▸ Files) and its line in Course Match / **some courses require in-person attendance on every day**",
        "cn": "依学校 Add/Drop 说明 PDF,12/14–16 轮正式加课截止(太平洋时间上午9点)/ 秋季最后一个 Block Week / **P/F 与退课截止因课程而异**,请查看本课程的 CMQ(Cohort Communication ▸ Files)和 Course Match 课程说明 / **有的课程要求每天现场出席**"
      }
    },
    {
      "date": "2026-12-19T09:00",
      "type": "registration",
      "title": {
        "kr": "Course Match 가을학기 시스템 종료 (9 AM PT)",
        "en": "Course Match closes for the fall term (9 AM PT)",
        "cn": "Course Match 秋季学期关闭(9 AM PT)"
      },
      "detail": {
        "kr": "시스템 자체가 닫히는 시각 · ⚠️ **개별 과목 마감은 이보다 훨씬 앞섭니다**",
        "en": "When the system itself closes · ⚠️ **individual course deadlines land much earlier**",
        "cn": "系统本身关闭的时刻 · ⚠️ **各课截止要早得多**"
      }
    },
    {
      "date": "2026-12-05",
      "type": "exam",
      "course": "FNCE",
      "hard": true,
      "title": {
        "kr": "FNCE Fed Challenge 발표 (10%)",
        "en": "FNCE Fed Challenge presentation (10%)",
        "cn": "FNCE Fed Challenge 发表(10%)"
      },
      "detail": {
        "kr": "학습팀이 **FOMC 위원 역할**로 하는 발표, 배점 **10%** / **12/5(토) 각 섹션의 FNCE 세션 안에서, Room 615**: 오전 세션 9:00–11:15, 오후 세션 1:30–3:15, 팀별 시각은 **Canvas FNCE 홈의 배정표** / 다른 섹션 세션에 배정된 팀은 그 세션에서 발표하고, 그날 MKTG 도 그 섹션과 함께 들어요 / 팀원 전원 참석과 기여가 필요하고, 교수는 발표자 1–2명을 권장 / 슬라이드는 **12/5 9:00 AM PT 전** Canvas 업로드 / 지침과 채점표 PDF 는 Files",
        "en": "Learning teams present in the role of **FOMC members**, worth **10%** / **Sat Dec 5, inside each section's FNCE session, Room 615**: morning session 9:00–11:15 AM, afternoon session 1:30–3:15 PM; your team's time is in the **table on the FNCE Canvas home page** / if your team is placed in the other section's session, you present there and take that day's MKTG with that section too / every member must attend and contribute; the professor recommends 1–2 presenters / upload slides to Canvas **before Dec 5, 9:00 AM PT** / guidelines and grade sheet PDFs are in Files",
        "cn": "学习小组扮演 **FOMC 委员**进行展示,占 **10%** / **12/5(周六)在各班的 FNCE 时段内,Room 615**:上午场 9:00–11:15,下午场 1:30–3:15,各组时间见 **FNCE Canvas 首页的安排表** / 被安排到另一班场次的小组就在该场次展示,当天的 MKTG 也和那个班一起上 / 全体组员须出席并有所贡献,教授建议 1–2 名主讲 / 幻灯片须在 **12/5 上午 9:00 PT 前**上传 Canvas / 指南与评分表 PDF 在 Files"
      },
      "new": true
    },
    {
      "date": "2026-11-29T23:59",
      "type": "quiz",
      "course": "FNCE",
      "hard": true,
      "title": {
        "kr": "FNCE 6130 Quiz #4",
        "en": "FNCE 6130 Quiz #4",
        "cn": "FNCE 6130 Quiz #4"
      },
      "detail": {
        "kr": "범위 **국제무역과 국제금융, 정부와 거시경제**, **11/29(일) 23:59 PT 마감**(11/7 토 16:01 부터 열려 있음), 시도 3회 중 최고점, 생성형 AI 와 팀 협업 허용 / 마지막 퀴즈(4회 중 best 3)",
        "en": "Covers **international trade and finance, government and the macroeconomy**; **due Sun Nov 29, 11:59 PM PT** (open since Sat Nov 7, 4:01 PM), best of 3 attempts, generative AI and teamwork allowed / the last quiz (best 3 of 4 count)",
        "cn": "范围 **国际贸易与国际金融、政府与宏观经济**,**11/29(周日)23:59 PT 截止**(11/7 周六 16:01 起开放),3 次尝试取最高分,允许生成式 AI 与团队合作 / 最后一次测验(4 次取最好的 3 次)"
      }
    },
    {
      "date": "2026-12-04T09:30",
      "type": "exam",
      "course": "FNCE",
      "hard": true,
      "title": {
        "kr": "FNCE 6130 기말고사 (9:30–11:30 AM)",
        "en": "FNCE 6130 final exam (9:30–11:30 AM)",
        "cn": "FNCE 6130 期末考试(上午 9:30–11:30)"
      },
      "detail": {
        "kr": "**12/4(금) 9:30–11:30 AM**(학교 시간표 확정), 강의실은 성(last name) 기준 **A–N Room 660, P–S Room 612, T–Z Room 615**(🟡 시간표에 O 는 없어요, 중간고사 때는 O–S 가 Room 612) / **전 범위**(후반부 비중이 약간 큼), **객관식 30–40개와 에세이 1–2개** / 교실에서 **Canvas + LockDown Browser → 노트북 필수**(미리 설치하고 점검), 클로즈드북, **손글씨 단면 노트 1장**(올해부터 양면 불가), 기본 계산기 허용, 휴대폰 금지 / 배점은 중간의 **2배**(11/7 수업 안내) / 시험 뒤 12:00 게스트 세션(Room 660)",
        "en": "**Fri Dec 4, 9:30–11:30 AM** (confirmed by the school schedule); rooms by last name **A–N Room 660, P–S Room 612, T–Z Room 615** (🟡 the schedule lists no room for O; for the midterm, O–S was in Room 612) / **cumulative** (slightly heavier on the second half), **30–40 multiple-choice and 1–2 essays** / in class on **Canvas + LockDown Browser → laptop required** (install and test it beforehand), closed book, **one single-sided handwritten sheet** (no double-sided from this year), basic calculator allowed, no phones / weighted **twice** the midterm (per the Nov 7 class) / guest session at 12:00 after the exam (Room 660)",
        "cn": "**12/4(周五)上午 9:30–11:30**(学校课表已确认),按姓氏分教室 **A–N Room 660,P–S Room 612,T–Z Room 615**(🟡 课表未列出 O,期中时 O–S 在 Room 612) / **全范围**(后半部分比重略大),**30–40 道选择题与 1–2 道论述题** / 在教室用 **Canvas + LockDown Browser → 须带笔记本电脑**(提前安装并测试),闭卷,**单面手写笔记一张**(今年起不可双面),可用基本计算器,禁止手机 / 分值为期中的 **2 倍**(11/7 课堂说明) / 考后 12:00 有嘉宾分享(Room 660)"
      },
      "new": true
    },
    {
      "date": "2026-12-03T23:59",
      "type": "quiz",
      "course": "STAT",
      "hard": true,
      "title": {
        "kr": "STAT 6130 Quiz 5 (5점)",
        "en": "STAT 6130 Quiz 5 (5 pts)",
        "cn": "STAT 6130 Quiz 5(5分)"
      },
      "detail": {
        "kr": "마지막 퀴즈, **지금 열려 있어요, 12/3(목) 23:59 PT 마감**(Canvas), 5점, 🤖 생성 AI 금지",
        "en": "The last quiz, **open now, due Thu Dec 3, 11:59 PM PT** (Canvas), 5 pts, 🤖 no generative AI",
        "cn": "最后一次测验,**现已开放,12/3(周四)23:59 PT 截止**(Canvas),5 分,🤖 禁用生成式 AI"
      }
    },
    {
      "date": "2026-12-19",
      "type": "exam",
      "course": "STAT",
      "hard": true,
      "title": {
        "kr": "STAT 6130 기말고사 (36점)",
        "en": "STAT 6130 final exam (36 pts)",
        "cn": "STAT 6130 期末考试(36分)"
      },
      "detail": {
        "kr": "**배점 35% · 범위 = BAUR 자료만** · 12/18 Class 10 이 리뷰 · **closed book · LockDown 브라우저 → 노트북 필수** · ⏰ 시작 시각은 주말 시간표가 나오면 갱신(Canvas 의 20:59 는 성적 칸 마감일 뿐)",
        "en": "**35% of the grade · BAUR material only** · Class 10 on Dec 18 is the review · **closed book · LockDown Browser → bring a laptop** · ⏰ start time will be added once the weekend timetable is out (the 8:59 PM on Canvas is just the gradebook due date)",
        "cn": "**占成绩 35% · 只考 BAUR 内容** · 12/18 第10课为复习 · **闭卷 · LockDown 浏览器 → 必须带笔记本** · ⏰ 开考时间待周末课表公布后更新(Canvas 上的 20:59 只是成绩栏截止日)"
      }
    },
    {
      "date": "2026-12-23T23:59",
      "type": "paper",
      "course": "STAT",
      "hard": true,
      "title": {
        "kr": "STAT 6130 Homework 4 (100점)",
        "en": "STAT 6130 Homework 4 (100 pts)",
        "cn": "STAT 6130 Homework 4(100分)"
      },
      "detail": {
        "kr": "⚠️ **배점 100점(성적의 12%)으로 이 과목 최대 항목**, 11/6 배포, 큰 다중회귀 **예측 경쟁 2부** / 마감은 **Canvas 기준 12/23(수) 23:59 PT**(실라버스엔 12/24, 날짜가 다르면 Canvas 기준) / **연말 일정과 겹칩니다**, 12/19 기말 직후",
        "en": "⚠️ **100 points (12% of the grade), the largest single item**, handed out Nov 6, **part 2 of the prediction competition** (big multiple regression) / due **Wed Dec 23, 11:59 PM PT per Canvas** (the syllabus says Dec 24; when they differ, go by Canvas) / **collides with the holidays**, right after the Dec 19 final",
        "cn": "⚠️ **100分(占总成绩12%),本课程单项最高**,11/6 发布,大型多元回归**预测竞赛第二部分** / 截止 **以 Canvas 为准 12/23(周三)23:59 PT**(大纲写 12/24,不一致时以 Canvas 为准)/ **与年末假期重叠**,紧接 12/19 期末之后"
      }
    },
    {
      "date": "2026-12-04",
      "type": "session",
      "course": "WEMBA",
      "hard": false,
      "title": {
        "kr": "🍽️ Term 2 오프캠퍼스 디너 #2",
        "en": "🍽️ Term 2 off-campus dinner #2",
        "cn": "🍽️ 第二学期校外晚餐 #2"
      },
      "detail": {
        "kr": "**12/4(금) MKTG 수업(4:15–7:15 PM) 뒤 저녁**, Greenphire(ClinCard) 크레딧 $120 중 남은 금액 사용 / 카드 사용에 문제가 있으면 Craig 에게 직접 연락(11/24 공지) / 같은 날 FNCE 기말, STAT Class 9, MKTG S5–S6",
        "en": "**Fri Dec 4, in the evening after MKTG (4:15–7:15 PM)**; use whatever remains of the $120 Greenphire (ClinCard) credit / if your card isn't working, contact Craig directly (Nov 24 announcement) / same day as the FNCE final, STAT Class 9 and MKTG S5–S6",
        "cn": "**12/4(周五)MKTG 课(下午 4:15–7:15)之后的晚上**,使用 Greenphire(ClinCard)$120 额度的余额 / 卡片使用有问题请直接联系 Craig(11/24 公告) / 同一天还有 FNCE 期末、STAT Class 9、MKTG S5–S6"
      },
      "new": true
    },
    {
      "date": "2026-12-03T19:15",
      "type": "session",
      "course": "WEMBA",
      "hard": false,
      "title": {
        "kr": "🎙 Executive Perspectives 동문 대담: Ajit Mohan (Zoom, 사전 등록, 선택)",
        "en": "🎙 Executive Perspectives alumni talk: Ajit Mohan (Zoom, registration, optional)",
        "cn": "🎙 Executive Perspectives 校友对谈:Ajit Mohan(Zoom,需报名,可选)"
      },
      "detail": {
        "kr": "**12/3(목) 19:15 PT, Zoom**, Ajit Mohan WG'05(Snap 최고사업책임자), 자리 한정, 사전 등록 필수(Cohort Communication 공지 10/23), 같은 밤 STAT Quiz 5 마감",
        "en": "**Thu Dec 3, 7:15 PM PT, Zoom**, Ajit Mohan WG'05 (chief business officer, Snap Inc.); space is limited, registration required (Cohort Communication announcement, Oct 23); STAT Quiz 5 is due the same night",
        "cn": "**12/3(周四)19:15 PT,Zoom**,Ajit Mohan WG'05(Snap 首席商务官),名额有限,须提前报名(Cohort Communication 10/23 公告),同晚 STAT Quiz 5 截止"
      }
    },
    {
      "date": "2026-12-18T17:15",
      "type": "session",
      "course": "WEMBA",
      "hard": false,
      "title": {
        "kr": "🎙 Executive Perspectives 동문 대담: Ursheet Parikh (대면, 사전 등록, 선택)",
        "en": "🎙 Executive Perspectives alumni talk: Ursheet Parikh (in person, registration, optional)",
        "cn": "🎙 Executive Perspectives 校友对谈:Ursheet Parikh(线下,需报名,可选)"
      },
      "detail": {
        "kr": "**12/18(금) 17:15 PT, 대면**, Ursheet Parikh WG'05(Mayfield 벤처 파트너), 뷔페에서 저녁을 받아 세션에 들고 들어가면 됩니다, 자리 한정, 사전 등록 필수(Cohort Communication 공지 10/23), 장소는 공지에서 확인",
        "en": "**Fri Dec 18, 5:15 PM PT, in person**, Ursheet Parikh WG'05 (venture partner, Mayfield); grab dinner from the buffet and bring it into the session; space is limited, registration required (Cohort Communication announcement, Oct 23); check the announcement for the room",
        "cn": "**12/18(周五)17:15 PT,线下**,Ursheet Parikh WG'05(Mayfield 风险合伙人),可从自助餐取晚餐带入会场,名额有限,须提前报名(Cohort Communication 10/23 公告),地点以公告为准"
      }
    },
    {
      "date": "2026-12-05T09:00",
      "type": "paper",
      "course": "FNCE",
      "hard": true,
      "title": {
        "kr": "FNCE Fed Challenge 슬라이드 업로드",
        "en": "FNCE Fed Challenge slide upload",
        "cn": "FNCE Fed Challenge 幻灯片上传"
      },
      "detail": {
        "kr": "**12/5(토) 9:00 AM PT 전**, Canvas ▸ Assignments ▸ Fed Challenge Presentation Upload, 팀에서 1명이 PPT 또는 PDF 로, 첫 장에 기관명과 팀원 전원 이름 / 발표 세션 배정은 Canvas FNCE 홈",
        "en": "**Before Sat Dec 5, 9:00 AM PT**, Canvas ▸ Assignments ▸ Fed Challenge Presentation Upload; one member uploads a PPT or PDF with the institution and every team member's name on the first slide / session assignments are on the FNCE Canvas home page",
        "cn": "**12/5(周六)上午 9:00 PT 前**,Canvas ▸ Assignments ▸ Fed Challenge Presentation Upload,由一名组员上传 PPT 或 PDF,首页写机构名与全体组员姓名 / 场次安排见 Canvas FNCE 首页"
      }
    },
    {
      "date": "2026-12-05T12:00",
      "type": "session",
      "course": "MKTG",
      "hard": false,
      "title": {
        "kr": "🎤 MKTG 6110 게스트 스피커 Advait Shinde (12:00–1:20 PM, Room 660)",
        "en": "🎤 MKTG 6110 guest speaker: Advait Shinde (12:00–1:20 PM, Room 660)",
        "cn": "🎤 MKTG 6110 嘉宾 Advait Shinde(12:00–1:20,Room 660)"
      },
      "detail": {
        "kr": "**12/5(토) 12:00–1:20 PM, Room 660, 두 섹션 함께**, Session 8, GoGuardian 공동창업자, 전 CEO / 점심은 11:30–12:00",
        "en": "**Sat Dec 5, 12:00–1:20 PM, Room 660, both sections together**; Session 8, GoGuardian co-founder and former CEO / lunch is 11:30–12:00",
        "cn": "**12/5(周六)12:00–1:20,Room 660,两个班一起**,Session 8,GoGuardian 联合创始人、前 CEO / 午餐 11:30–12:00"
      },
      "new": true
    },
    {
      "date": "2026-12-12T09:00",
      "type": "quiz",
      "course": "MKTG",
      "hard": false,
      "title": {
        "kr": "MKTG 6110 Practice Quiz (Respondus LockDown 점검, 1점)",
        "en": "MKTG 6110 Practice Quiz (Respondus LockDown check, 1 pt)",
        "cn": "MKTG 6110 Practice Quiz(Respondus LockDown 测试,1 分)"
      },
      "detail": {
        "kr": "Canvas ▸ Assignments, **12/12(토) 9:00 AM PT** 마감, 12/19 기말 전에 내 노트북에서 Respondus 가 되는지 미리 확인하는 연습",
        "en": "Canvas ▸ Assignments, due **Sat Dec 12, 9:00 AM PT**: a practice run to make sure Respondus works on your laptop before the Dec 19 final",
        "cn": "Canvas ▸ Assignments,**12/12(周六)9:00 AM PT** 截止,用来在 12/19 期末前确认自己的笔记本能正常运行 Respondus"
      }
    },
    {
      "date": "2026-12-17T18:00",
      "type": "paper",
      "course": "MKTG",
      "hard": true,
      "title": {
        "kr": "MKTG 6110 Pivot or Perish 시뮬레이션 보고서 (팀, 25%)",
        "en": "MKTG 6110 Pivot or Perish simulation write-up (team, 25%)",
        "cn": "MKTG 6110 Pivot or Perish 模拟报告(小组,25%)"
      },
      "detail": {
        "kr": "🟡 **마감 시각이 엇갈립니다**: 교수 공지(11/17)는 팀 결정과 보고서 모두 **12/17(목) 자정**, Canvas 과제는 **12/17(목) 6:00 PM PT**. 확정 전까지는 **더 이른 Canvas 시각 기준으로 준비**하세요 / 분량도 실라버스 일정표는 2쪽, 부록 작성 가이드는 2,500단어 미만으로 달라요(Files 의 `Simulation Write up .docx` 확인) / 내용은 팀 전략과 핵심 배운 점 / 시뮬레이션은 12/4 Session 5 에서 소개한 뒤 열리고, 그 뒤로는 팀이 원하는 때에 결정을 입력",
        "en": "🟡 **The due time is listed differently**: the professor's announcement (Nov 17) says both the team decisions and the write-up are due **Thu Dec 17 at midnight**; the Canvas assignment says **Thu Dec 17, 6:00 PM PT**. Until it is settled, **plan for the earlier Canvas time** / length also differs: 2 pages in the syllabus schedule, under 2,500 words in the appendix guide (see `Simulation Write up .docx` in Files) / content: team strategy and key learnings / the simulation opens after it is introduced in Session 5 on Dec 4; after that, teams enter decisions whenever they like",
        "cn": "🟡 **截止时间的标注不一致**:教授公告(11/17)写小组决策与报告均为 **12/17(周四)午夜**,Canvas 作业写 **12/17(周四)6:00 PM PT**。确定之前请**按较早的 Canvas 时间准备** / 篇幅也不同:大纲日程表写 2 页,附录写作指南写 2,500 词以内(见 Files 中的 `Simulation Write up .docx`) / 内容为小组策略与主要收获 / 模拟在 12/4 Session 5 介绍后开放,之后小组可随时输入决策"
      },
      "new": true
    },
    {
      "date": "2026-12-19",
      "type": "exam",
      "course": "MKTG",
      "hard": true,
      "title": {
        "kr": "MKTG 6110 기말고사 (35%)",
        "en": "MKTG 6110 final exam (35%)",
        "cn": "MKTG 6110 期末考试(35%)"
      },
      "detail": {
        "kr": "**12/19(토)**, 🟡 **Canvas 기준 9:30–11:30 AM**(12/18–19 학교 시간표가 나오면 다시 확인), Session 11(시뮬레이션 디브리프) 다음, 실라버스상 두 섹션 함께 / 대면 감독 객관식, **노트북 Respondus LockDown**(미리 설치, 12/12 Practice Quiz 로 점검), 노트 1장 양면(글자 크기 자유), 개인 응시 / ⚠️ 같은 날 STAT 기말",
        "en": "**Sat Dec 19**, 🟡 **9:30–11:30 AM per Canvas** (recheck once the Dec 18–19 school schedule is out), after Session 11 (simulation debrief), both sections together per the syllabus / proctored in person, multiple choice, **on your laptop with Respondus LockDown** (install it beforehand; test with the Dec 12 Practice Quiz), one page of notes, both sides, any font size, individual work / ⚠️ the STAT final is the same day",
        "cn": "**12/19(周六)**,🟡 **Canvas 显示上午 9:30–11:30**(待 12/18–19 学校课表公布后再确认),在 Session 11(模拟复盘)之后,按大纲两班一起 / 现场监考选择题,**用笔记本电脑 Respondus LockDown**(提前安装,用 12/12 的 Practice Quiz 测试),可带一页双面笔记(字号不限),独立作答 / ⚠️ 同一天还有 STAT 期末"
      },
      "new": true
    },
    {
      "date": "2026-12-02T12:00",
      "type": "registration",
      "course": "WEMBA",
      "hard": true,
      "new": true,
      "title": {
        "kr": "📝 2027년 5월 블록위크 재신청 마감 (12:00 PT, 15:00 ET)",
        "en": "📝 May 2027 block week re-registration due (12:00 noon PT, 3 PM ET)",
        "cn": "📝 2027 年 5 月 Block Week 重新报名截止(12:00 PT,15:00 ET)"
      },
      "detail": {
        "kr": "5월 개설 과목이 바뀌어 신청 양식이 다시 열렸어요(Cohort Communication 공지 11/25). **이전 양식으로 낸 5월 신청은 무효**(11/19 공지)라, 관심 있으면 **12/2(수) 12:00 PT 까지 WEMBA 신청 양식(apps.wharton.upenn.edu/student-tools/coursereg)에서 제출 또는 재제출**하세요 / 정원이 넘치면 추첨하고 **양식을 낸 학생만** 대상, 2년차 우선 / 양식의 그룹마다 1과목만, 관심 없으면 No Choice / **P/F 로 들으면 전공에 인정되지 않아요** / 제출 뒤 오는 확인 메일은 보관 / 마감을 놓치면 Course Match 에서 남은 자리나 대기만 가능 / 과목 정보와 Booklist: Cohort Communication ▸ Files ▸ Classes - Block Week",
        "en": "The May course line-up changed, so the registration form has reopened (Cohort Communication announcement, Nov 25). **May requests made on the previous form are disregarded** (Nov 19 announcement), so if you are interested, **submit or resubmit on the WEMBA registration form(apps.wharton.upenn.edu/student-tools/coursereg) by Wed Dec 2, 12:00 noon PT** / if a course is oversubscribed there is a lottery, **only for students who submitted the form**, second-years first / one course per group on the form; pick No Choice if none interests you / **a course taken Pass/Fail does not count toward a major** / keep the confirmation email you get after submitting / if you miss the deadline, only open seats or the waitlist in Course Match remain / course details and Booklist: Cohort Communication ▸ Files ▸ Classes - Block Week",
        "cn": "5 月开设的课程有变动,报名表重新开放(Cohort Communication 公告 11/25)。**用旧表提交的 5 月申请作废**(11/19 公告),有兴趣的同学请在 **12/2(周三)12:00 PT 前在 WEMBA 报名表(apps.wharton.upenn.edu/student-tools/coursereg)提交或重新提交** / 超额时抽签,**只有提交了报名表的同学**参加,二年级优先 / 表中每组只能选一门,不感兴趣选 No Choice / **以 P/F 修读不计入专业** / 提交后收到的确认邮件请保留 / 错过截止只能在 Course Match 选剩余名额或排候补 / 课程信息与 Booklist:Cohort Communication ▸ Files ▸ Classes - Block Week"
      }
    },
    {
      "date": "2026-12-04T12:00",
      "type": "session",
      "course": "FNCE",
      "hard": false,
      "new": true,
      "title": {
        "kr": "🎤 FNCE 6130 게스트 스피커 Nicolas Bossut (12:00–12:45 PM, Room 660)",
        "en": "🎤 FNCE 6130 guest speaker: Nicolas Bossut (12:00–12:45 PM, Room 660)",
        "cn": "🎤 FNCE 6130 嘉宾 Nicolas Bossut(12:00–12:45,Room 660)"
      },
      "detail": {
        "kr": "**12/4(금) 12:00–12:45 PM, Room 660**, Chevron VP, 주제 \"After the Final, Before the Fed\", 기말 뒤 점심 시간(11:30–1:00) 안에 열리고 **12:00 까지 착석**(학교 시간표 기준)",
        "en": "**Fri Dec 4, 12:00–12:45 PM, Room 660**; VP at Chevron, \"After the Final, Before the Fed\"; held during the lunch break (11:30–1:00) after the final, **be seated by 12:00** (per the school schedule)",
        "cn": "**12/4(周五)12:00–12:45,Room 660**,Chevron 副总裁,主题 \"After the Final, Before the Fed\",在期末后的午餐时段(11:30–1:00)内举行,**12:00 前入座**(依学校课表)"
      }
    },
    {
      "date": "2026-12-12",
      "type": "milestone",
      "course": "WEMBA",
      "hard": false,
      "new": true,
      "title": {
        "kr": "🖨 SF 캠퍼스 대형 프린터, 12/12(토)까지만 사용 가능",
        "en": "🖨 Large printers at Wharton SF available only through Sat Dec 12",
        "cn": "🖨 SF 校区大型打印机只能用到 12/12(周六)"
      },
      "detail": {
        "kr": "캠퍼스 이전 준비로 **12/12(토) 이후에는 Wharton SF 의 대형 프린터를 쓸 수 없어요**(Cohort Communication 공지 11/24) / 인쇄할 것은 미리 끝내고, **PaperCut 에 문서를 미리 올려 두면** 빠릅니다 / 12/12 뒤에는 가능하면 다른 곳에서 인쇄, 캠퍼스에는 Dining Room 과 Front Desk 의 소형 프린터 몇 대만(USB 연결, 분당 몇 장이라 대량 인쇄 불가) / 12/18–19 주말의 시험 노트와 슬라이드 인쇄는 미리 해 두세요",
        "en": "Because of the upcoming move, **the large printers at Wharton San Francisco will not be available after Sat Dec 12** (Cohort Communication announcement, Nov 24) / finish print jobs in advance; it is fastest if you **load your documents into PaperCut beforehand** / after Dec 12, print elsewhere if you can; on campus there will be only a few desktop printers in the Dining Room and at the Front Desk (USB, a few pages a minute, no large jobs) / print exam note sheets and slides for the Dec 18–19 weekend ahead of time",
        "cn": "因校区即将搬迁,**12/12(周六)之后 Wharton SF 的大型打印机不能使用**(Cohort Communication 公告 11/24) / 要打印的请提前完成,**提前把文件上传到 PaperCut** 会更快 / 12/12 之后尽量在别处打印,校内只有 Dining Room 和 Front Desk 的几台小型打印机(USB 连接,每分钟几页,无法大量打印) / 12/18–19 周末的考试笔记和幻灯片请提前打印"
      }
    },
    {
      "date": "2026-12-19",
      "type": "session",
      "course": "WEMBA",
      "hard": false,
      "new": true,
      "title": {
        "kr": "🎉 Term 2 종강 파티 (수업 뒤, Dining Room)",
        "en": "🎉 Term 2 end-of-term party (after class, Dining Room)",
        "cn": "🎉 Term 2 结课派对(课后,Dining Room)"
      },
      "detail": {
        "kr": "**12/19(토) 수업 뒤, Dining Room**(12/4–5 학교 시간표의 Save the date), 시각은 12/18–19 시간표가 나오면 갱신 / 같은 날 STAT, MKTG 기말",
        "en": "**Sat Dec 19, after class, in the Dining Room** (a save-the-date on the Dec 4–5 school schedule); the time will be added once the Dec 18–19 schedule is out / same day as the STAT and MKTG finals",
        "cn": "**12/19(周六)课后,Dining Room**(12/4–5 学校课表上的 Save the date),具体时间待 12/18–19 课表公布后更新 / 同一天有 STAT、MKTG 期末"
      }
    }
  ],
  "courses": [
    {
      "code": "LGST 6120",
      "color": "#ffb3c7",
      "name": {
        "kr": "Responsibility in Business · Brian Feinstein",
        "en": "Responsibility in Business · Brian Feinstein",
        "cn": "Responsibility in Business · Brian Feinstein"
      },
      "headline": {
        "kr": "✅ 종강, 모든 평가 끝남, 1st Half, 0.5 CU",
        "en": "✅ Course complete, all assessments done, 1st Half, 0.5 CU",
        "cn": "✅ 已结课,所有评分项目均已完成,上半学期,0.5 CU"
      },
      "points": [
        {
          "kr": "✅ **끝난 것**: Values Paper, 인클래스 퀴즈 2회(8/28, 9/26), 그룹 발표(10/9–10), 수업 6회(10/10 종강), 최종 페이퍼(11/3 마감) / 이 과목에 남은 제출물은 없어요",
          "en": "✅ **All done**: Values Paper, two in-class quizzes (Aug 28, Sep 26), group presentation (Oct 9–10), all six classes (ended Oct 10), final paper (due Nov 3) / nothing left to submit",
          "cn": "✅ **已全部完成**:Values Paper、两次课堂测验(8/28、9/26)、小组展示(10/9–10)、6 次课(10/10 结课)、期末论文(11/3 截止)/ 本课程已无待交作业"
        },
        {
          "kr": "📖 **Unit III 리딩 정리 카드** — Pershing's Expedition · ABC와 FCC · Meyer(헤어 브레이딩 면허) · Uber 의 한 문장 요약, 인물 카드 85개, 찬반 쟁점 · 복습할 때 → <a href=\"lgst-unit3.html\" target=\"_blank\" rel=\"noopener\">페이지 열기 ↗</a>",
          "en": "📖 **Unit III reading cards** — one-line summaries of Pershing's Expedition, ABC & FCC, Meyer (hair-braiding licenses) and Uber, 85 who's-who cards, and the arguments on each side · handy for review → <a href=\"lgst-unit3.html\" target=\"_blank\" rel=\"noopener\">Open the page ↗</a>",
          "cn": "📖 **Unit III 阅读卡片** — Pershing's Expedition、ABC 与 FCC、Meyer(编发执照)、Uber 的一句话总结,85 张人物卡与正反论点 · 复习时可用 → <a href=\"lgst-unit3.html\" target=\"_blank\" rel=\"noopener\">打开页面 ↗</a>"
        }
      ]
    },
    {
      "code": "FNCE 6130",
      "color": "#0b051d",
      "name": {
        "kr": "Macroeconomics & the Global Economy · Anthony Landry",
        "en": "Macroeconomics & the Global Economy · Anthony Landry",
        "cn": "宏观经济与全球经济环境 · Anthony Landry"
      },
      "headline": {
        "kr": "✅ L1–17 완료, 남은 것: **기말 12/4(금) 9:30–11:30 AM**, **Fed Challenge 12/5(토)**, **Quiz #4 11/29(일) 23:59**, 1.0 CU",
        "en": "✅ L1–17 done. Still to come: **final Fri Dec 4, 9:30–11:30 AM**, **Fed Challenge Sat Dec 5**, **Quiz #4 Sun Nov 29, 11:59 PM**, 1.0 CU",
        "cn": "✅ L1–17 已完成,剩余:**期末 12/4(周五)上午 9:30–11:30**、**Fed Challenge 12/5(周六)**、**Quiz #4 11/29(周日)23:59**,1.0 CU"
      },
      "points": [
        {
          "new": true,
          "kr": "📍 **12/4–5 시간과 강의실(학교 시간표 확정)**: **기말 12/4(금) 9:30–11:30 AM**, 성(last name) 기준 A–N Room 660, P–S Room 612, T–Z Room 615 / **게스트 스피커 Nicolas Bossut(Chevron VP) 12/4 12:00–12:45 PM, Room 660**, 12:00 까지 착석 / **Fed Challenge 12/5(토), Room 615**: 각 섹션의 FNCE 세션 안에서(오전 세션 9:00–11:15, 오후 세션 1:30–3:15), 팀별 시각은 Canvas 홈의 배정표",
          "en": "📍 **Dec 4–5 times and rooms (confirmed by the school schedule)**: **final Fri Dec 4, 9:30–11:30 AM**, by last name A–N Room 660, P–S Room 612, T–Z Room 615 / **guest speaker Nicolas Bossut (VP, Chevron), Dec 4, 12:00–12:45 PM, Room 660**, be seated by 12:00 / **Fed Challenge Sat Dec 5, Room 615**: inside each section's FNCE session (morning session 9:00–11:15 AM, afternoon session 1:30–3:15 PM); team times are in the table on the Canvas home page",
          "cn": "📍 **12/4–5 时间与教室(学校课表已确认)**:**期末 12/4(周五)上午 9:30–11:30**,按姓氏 A–N Room 660,P–S Room 612,T–Z Room 615 / **嘉宾 Nicolas Bossut(Chevron 副总裁)12/4 12:00–12:45,Room 660**,12:00 前入座 / **Fed Challenge 12/5(周六),Room 615**:在各班的 FNCE 时段内(上午场 9:00–11:15,下午场 1:30–3:15),各组时间见 Canvas 首页的安排表"
        },
        {
          "kr": "🗓 **학기 로드맵(실라버스)**: ✅ L1–17(8/28–11/7), 10/8 중간 / 남은 것: **12/4(금) 기말, 12/5(토) Fed Challenge 발표** / ⏰ 퀴즈: ✅ Q1, Q2, Q3 / **Q4 11/7(토) 16:01 열림 → 11/29(일) 23:59 PT**(국제무역과 금융, 정부와 거시경제), best 3 of 4",
          "en": "🗓 **Term roadmap (syllabus)**: ✅ L1–17 (Aug 28 – Nov 7), midterm Oct 8 / still to come: **final Fri Dec 4, Fed Challenge presentations Sat Dec 5** / ⏰ Quizzes: ✅ Q1, Q2, Q3 / **Q4 opened Sat Nov 7, 4:01 PM → due Sun Nov 29, 11:59 PM PT** (international trade and finance, government and the macroeconomy), best 3 of 4",
          "cn": "🗓 **学期路线图(大纲)**:✅ L1–17(8/28–11/7),10/8 期中 / 剩余:**12/4(周五)期末,12/5(周六)Fed Challenge 展示** / ⏰ 测验:✅ Q1、Q2、Q3 / **Q4 11/7(周六)16:01 已开放 → 11/29(周日)23:59 PT**(国际贸易与金融、政府与宏观经济),4 次取最好 3 次"
        },
        {
          "kr": "🎯 **배점은 시험 70%, 퀴즈 10%, Fed Challenge 10%, 참여 10%**(실라버스 확정) / 퀴즈는 4회 중 best 3, 시험은 중간 1 : 기말 2 중 최저 하나를 버림(기말을 더 잘 보면 중간은 버려짐) / **Fed Challenge** = 학습팀이 FOMC 위원 역할로 하는 **12/5(토) 발표**, 세션은 오전 9:00–11:15, 오후 1:30–3:15, 팀별 배정표는 Canvas FNCE 홈, 지침과 채점표 PDF 는 Files",
          "en": "🎯 **Grading: exams 70%, quizzes 10%, Fed Challenge 10%, participation 10%** (final syllabus) / best 3 of 4 quizzes; for exams, the lower of midterm (1x) and final (2x) is dropped (do better on the final and the midterm goes) / **Fed Challenge** = learning teams present as FOMC members on **Sat Dec 5**, sessions 9:00–11:15 AM and 1:30–3:15 PM, team assignments on the FNCE Canvas home page, guidelines and grade sheet PDFs in Files",
          "cn": "🎯 **评分:考试 70%、测验 10%、Fed Challenge 10%、参与 10%**(大纲确定)/ 测验 4 次取最好 3 次,考试在期中(1)与期末(2)中去掉较低的一个(期末考得更好则期中不计)/ **Fed Challenge** = 学习小组扮演 FOMC 委员,**12/5(周六)展示**,场次上午 9:00–11:15、下午 1:30–3:15,各组安排见 Canvas FNCE 首页,指南与评分表 PDF 在 Files"
        },
        {
          "kr": "🖥 **L8부터 슬라이드가 PDF + Quarto(HTML) 두 형식** — 기준은 PDF, Quarto 는 베타(일부 애니메이션은 Quarto 에만)",
          "en": "🖥 **From L8 on, slides come in two formats: PDF and Quarto (HTML)** — the PDF is the official one; Quarto is in beta (some animations exist only there)",
          "cn": "🖥 **从 L8 起课件有 PDF 与 Quarto(HTML)两种格式** — 以 PDF 为准,Quarto 为测试版(部分动画只在 Quarto 中)"
        },
        {
          "kr": "💻 **노트북 금지 조항은 없습니다** · 시험은 교실에서 **Canvas + Respondus LockDown Browser** 로 보므로 **12/4 기말에 노트북 필수** · 📷 강의 촬영·녹화는 화면에 띄운 것 포함 엄금(윤리강령)",
          "en": "💻 **No laptop ban in this class** · exams run in the classroom on **Canvas + Respondus LockDown Browser**, so **bring a laptop to the Dec 4 final** · 📷 no photos or recordings of lectures, including what's on screen (code of ethics)",
          "cn": "💻 **本课不禁止笔记本** · 考试在教室用 **Canvas + Respondus LockDown Browser** 进行,**12/4 期末必须带笔记本** · 📷 严禁拍摄或录制课程(包括投影内容,违反学术诚信守则)"
        },
        {
          "kr": "📝 **기말 형식(11/7 수업)**: **객관식 30–40개와 에세이 1–2개**, 전 범위지만 **후반부 비중이 약간 큼** / 클로즈드북, **손글씨 단면 노트 1장(8.5×11), 올해부터 양면 불가**, 타이핑, 인쇄, 태블릿으로 만든 노트 금지 / 교실에서 **Canvas + LockDown Browser**, 기본 계산기 허용, **휴대폰 금지** / 팀 공동 작성이나 슬라이드, 솔루션 통째 복사도 금지",
          "en": "📝 **Final exam format (Nov 7 class)**: **30–40 multiple-choice questions and 1–2 essays**, cumulative but **slightly heavier on the second half** / closed-book, **one single-sided handwritten sheet (8.5×11); double-sided is not allowed from this year**; no typed, printed or tablet-made notes / in class on **Canvas + LockDown Browser**, a basic calculator is allowed, **no phones** / no team-written sheets and no copying whole slides or solutions",
          "cn": "📝 **期末形式(11/7 课上)**:**30–40 道选择题与 1–2 道论述题**,全范围但**后半部分比重略大** / 闭卷,**单面手写笔记一张(8.5×11),今年起不可双面**,禁止打字、打印或平板制作的笔记 / 在教室通过 **Canvas + LockDown Browser** 进行,可用基本计算器,**禁止手机** / 不得小组合写,也不得整段抄幻灯片或答案"
        },
        {
          "kr": "📋 **시험 형식**, 교수 원문: *\"대부분 **3분의 2에서 4분의 3이 객관식**이고 짧은 서술이 조금. 제가 이야기로 끌고 가면 **increase, decrease, appreciate, depreciate 를 채우고 숫자를 대입**하는 식입니다.\"* 거대 모형 풀이는 없습니다",
          "en": "📋 **Exam format**, in his words: *\"most of the time it is **two-thirds to three-quarters multiple choice**, then some short essay. I walk you through a story and **you fill in increase, decrease, appreciate, depreciate, and plug in some numbers.**\"* No large model derivations",
          "cn": "📋 **考试形式**,教授原话:*\"大多数情况下 **三分之二至四分之三为选择题**,另有少量简答。我会用一个情境带着你走,**你只需填入 increase、decrease、appreciate、depreciate 并代入数字。**\"* 不考大型模型推导"
        },
        {
          "kr": "⚠️ **진짜 난이도는 강의 사이의 연결입니다** — 교수 원문: *\"이 수업은 소설 같습니다. **각 강의는 그 자체로는 꽤 쉽습니다. 그런데 강의들을 연결하기 시작해야 하고, 진짜 어려움은 거기서 옵니다.**\"*",
          "en": "⚠️ **The real difficulty is linking the lectures** — in his words: *\"the class is a little bit like a novel. **Each lecture by itself is quite easy. But you are going to have to start linking those classes, and this is where the real challenge is going to come.**\"*",
          "cn": "⚠️ **真正的难点在于把各讲连起来** — 教授原话:*\"这门课有点像一部小说。**每一讲本身都相当容易,但你必须开始把它们串联起来,真正的挑战就在那里。**\"*"
        },
        {
          "kr": "🔁 **퀴즈 규칙**: 시도 3회, 최고점 반영, 정오답 확인 가능 / **1차를 그냥 풀어 보고 오답을 확인한 뒤 2, 3차**를 보는 것이 설계 의도입니다",
          "en": "🔁 **Quiz rules**: three attempts, best score counts, and you can see which answers were right / the intended approach is to **take attempt 1 cold, review what you missed, then use attempts 2 and 3**",
          "cn": "🔁 **测验规则**:可尝试 3 次,取最高分,可查看对错 / 设计意图是**先直接做第 1 次,看完错题再做第 2、3 次**"
        },
        {
          "kr": "🤖 **퀴즈는 생성형 AI 와 팀 협업 모두 허용됩니다** — Landry 교수 원문: *\"막혔을 때는 답이 아니라 힌트나 설명을 물으세요. 생각을 대체하는 게 아니라 강화하는 데 쓰라는 뜻입니다. 시험장에는 AI 가 없습니다.\"*",
          "en": "🤖 **Quizzes explicitly allow both generative AI and team collaboration** — Professor Landry: *\"When you get stuck, consider asking AI for a hint or an explanation rather than the answer. The goal is to use AI to strengthen your thinking, not replace it. You will not have AI when you take the exams.\"*",
          "cn": "🤖 **测验明确允许使用生成式 AI 与团队协作** — Landry 教授原文:*\"卡住时请向 AI 询问提示或解释,而非答案。目的是强化而非取代你的思考。考试时不会有 AI。\"*"
        },
        {
          "kr": "⚠️ **결석 4회를 넘으면 사유를 불문하고 낙제**입니다 · 지각도 명시적으로 지적돼 있어요",
          "en": "⚠️ **More than four absences means you cannot pass**, excused or not · punctuality is called out too",
          "cn": "⚠️ **缺席超过四次即无法及格**(无论是否有正当理由)· 大纲亦强调守时"
        },
        {
          "kr": "🎥 **수업 녹화**: Canvas ▸ **Class Recordings** 탭에 수업 녹화가 올라와 있어요(11/9 공지) / 개인 학습용만, 공유 금지 / **촬영과 개인 녹음은 금지**(윤리강령)",
          "en": "🎥 **Class recordings**: the lecture recordings are up under Canvas ▸ **Class Recordings** (announced Nov 9) / for your own study only, don't share / **no filming or personal recording** (code of conduct)",
          "cn": "🎥 **课堂录像**:Canvas ▸ **Class Recordings** 栏已有课堂录像(11/9 公告)/ 仅供个人学习,禁止分享 / **禁止拍摄与个人录音**(行为准则)"
        },
        {
          "kr": "🗂 **Files 의 기말 준비 세트**: **Final Practice 문제와 답안(11/7)**, **Q3 문제와 답안(11/9)**, Q1, Q2 문제와 AK(정답), `Midterm Practice` 와 AK, 중간 문제와 AK, `Jones5_answers.pdf`(교과서 연습문제 해답), 강의 슬라이드",
          "en": "🗂 **Final-prep set in Files**: **Final Practice questions and answers (Nov 7)**, **Q3 questions and answers (Nov 9)**, Q1 and Q2 with AKs (answer keys), `Midterm Practice` and its AK, the midterm and its AK, `Jones5_answers.pdf` (textbook exercise answers), lecture slides",
          "cn": "🗂 **Files 里的期末备考资料**:**Final Practice 题目与答案(11/7)**、**Q3 题目与答案(11/9)**、Q1、Q2 题目与 AK(答案)、`Midterm Practice` 与 AK、期中试题与 AK、`Jones5_answers.pdf`(教材习题答案)、课程幻灯片"
        },
        {
          "kr": "💬 **원격 질문은 이메일이 아니라 Canvas Discussion Board** 로 하라고 교수가 요청했습니다 / TA Zoom 오피스아워 **월 18:00 Jonathan Maimon, 화 20:00 Adhip Gupta (PT)** / 📻 권유 습관: 경제지 1종 정기 구독, 시간이 없으면 **금요일 Marketplace 팟캐스트 첫 10분**",
          "en": "💬 **For remote questions, use the Canvas Discussion Board rather than email**, per Landry / TA Zoom office hours **Mon 6:00 PM Jonathan Maimon, Tue 8:00 PM Adhip Gupta (PT)** / 📻 Suggested habit: subscribe to one economics outlet, or if you are short on time, **the first 10 minutes of Friday's Marketplace podcast**",
          "cn": "💬 **远程提问请用 Canvas Discussion Board,不要发邮件**(教授要求)/ TA Zoom 答疑 **周一 18:00 Jonathan Maimon、周二 20:00 Adhip Gupta(PT)** / 📻 建议习惯:订阅一份经济类媒体,没时间的话听**周五 Marketplace 播客的前 10 分钟**"
        },
        {
          "kr": "📕 **교재: *Macroeconomics* 6판 · Charles Jones · ISBN 9781324063612** — 하드카피·ebook 둘 다 가능",
          "en": "📕 **Textbook: *Macroeconomics*, 6th ed · Charles Jones · ISBN 9781324063612** — hardcopy or ebook",
          "cn": "📕 **教材:*Macroeconomics* 第6版 · Charles Jones · ISBN 9781324063612** — 纸质或电子版均可"
        },
        {
          "kr": "⏳ 1.0 CU 로 가을 내내 이어지며 **12/5 에 끝납니다.** 12/18 마지막 주말에는 이 과목이 없어요",
          "en": "⏳ A 1.0 CU course running through **Dec 5**. It does not appear on the final weekend of Dec 18",
          "cn": "⏳ 1.0 CU 贯穿秋季,至 **12/5** 结束。12/18 最后周末无此课"
        }
      ]
    },
    {
      "code": "STAT 6130",
      "color": "#8e8a99",
      "name": {
        "kr": "Regression Analysis for Management · Richard Waterman",
        "en": "Regression Analysis for Management · Richard Waterman",
        "cn": "回归分析 · Richard Waterman"
      },
      "headline": {
        "kr": "✅ Class 1–8 완료, 다음 **12/4(금) 1:00–4:00 PM Class 9(Room 660)**, **Quiz 5 12/3(목) 23:59**, 기말 12/19, HW4 12/23, 1.0 CU",
        "en": "✅ Classes 1–8 done. Next: **Class 9 on Fri Dec 4, 1:00–4:00 PM (Room 660)**, **Quiz 5 Thu Dec 3, 11:59 PM**, final Dec 19, HW4 Dec 23, 1.0 CU",
        "cn": "✅ Class 1–8 已完成,下一步:**12/4(周五)下午 1:00–4:00 Class 9(Room 660)**、**Quiz 5 12/3(周四)23:59**、期末 12/19、HW4 12/23,1.0 CU"
      },
      "points": [
        {
          "kr": "📝 **중간고사 결과(10/23)**: 평균 약 75%, 표준편차 16%(교수: 예년과 비슷, \"대부분 후반부를 좋은 상태로 시작\"), **28점 이상 A, 20–27 B, 19 이하 C**, 전체 분포는 Files ▸ Grade Distributions, 시험지와 정답은 10/31 Canvas 에 공개됐어요",
          "en": "📝 **Midterm results (Oct 23)**: mean about 75%, SD 16% (in line with past years; Waterman: \"the majority of students are in great shape for the second half\"), **28+ = A, 20–27 = B, 19 or below = C**, full distribution in Files ▸ Grade Distributions; the exam with answers went up on Canvas on Oct 31",
          "cn": "📝 **期中成绩(10/23)**:平均约 75%,标准差 16%(教授:与往年一致,\"大多数同学下半学期状态很好\"),**28 分以上 A,20–27 B,19 以下 C**,完整分布见 Files ▸ Grade Distributions,试卷与答案已于 10/31 在 Canvas 公开"
        },
        {
          "kr": "🎯 **교수가 권한 시험 공부법**(중간 때 안내, 기말도 같은 방식): Canvas 기출을 **실전처럼(sight unseen)** 풀고, 틀린 문제의 공통 개념을 강의 노트, 녹화, 케이스북으로 메운 뒤 다음 회차로 / 교수: 실제 문제는 기출과 **\"very strong\"** 하게 닮음, 기출 추가는 없음(원하면 기출을 ChatGPT 에 넣어 비슷한 문제를 만들라고 함) / **기말 범위는 BAUR 자료(회귀)**",
          "en": "🎯 **How Waterman suggests studying** (given before the midterm, same approach for the final): work a Canvas past exam **sight unseen**, find the common concepts behind your misses and fill them in with lecture notes, recordings and the casebook, then move on to the next one / Waterman: the real questions resemble the past exams **\"very strongly\"**; no new past exams will be added (he suggests feeding past exams to ChatGPT to make similar questions) / **the final covers only the BAUR material (regression)**",
          "cn": "🎯 **教授推荐的备考方法**(期中前说明,期末同样适用):把 Canvas 上的历年试题**当真考(sight unseen)**来做,找出错题背后的共同概念,用课堂笔记、录像和案例集补上,再做下一套 / 教授:真题与历年试题**\"very strong\"**地相似,不会再加新的历年试题(想要可以把历年试题给 ChatGPT 生成类似题目)/ **期末只考 BAUR 内容(回归)**"
        },
        {
          "kr": "📄 **기출 표지의 공통 규칙**(Exam 2·3 · 2016 · 2019 · 2007 예제) — '유의(significant)'는 통계적 유의 · p-value 기준 **0.05** · **95% 신뢰구간** · 대립가설은 **양측**(2019 표지) · 로그는 **자연로그(ln)** · **오답 감점 없음**(모르면 찍기) · 형식은 Exam 2·3 · 2016 · 2019 = 객관식 35–38문항 · 2시간으로 이번과 비슷하고, **Exam 1 은 옛 지필 형식**(서술 2 + 객관식 12) · Pras 가 공유한 2016 · 2019 기출은 정답 알파벳만 있음(해설 없음) — 올해 표지 지시가 다르면 그쪽이 우선",
          "en": "📄 **Rules repeated on past exam covers** (Exams 2 and 3, 2016, 2019, the 2007 example) — \"significant\" means statistically significant · p-value cut-off **0.05** · **95% confidence intervals** · alternatives are **two-sided** (2019 cover) · logs are **natural logs (ln)** · **no penalty for wrong answers** (never leave one blank) · Exams 2 and 3, 2016 and 2019 are close to this year's format (35–38 multiple-choice, 2 hours); **Exam 1 is the old paper format** (2 written + 12 multiple-choice) · the 2016 and 2019 exams Pras shared have letter answers only, no worked solutions — if this year's cover says otherwise, follow it",
          "cn": "📄 **往年试卷封面的共同规则**(Exam 2·3 · 2016 · 2019 · 2007 样卷)— \"significant\" 指统计显著 · p 值阈值 **0.05** · **95% 置信区间** · 备择假设为**双侧**(2019 封面)· 对数用**自然对数(ln)** · **答错不扣分**(不会也要选)· Exam 2·3、2016、2019 与今年形式相近(选择题 35–38 道 · 2 小时),**Exam 1 为旧式纸笔考试**(2 道简答 + 12 道选择)· Pras 分享的 2016、2019 真题只有字母答案、没有解析 — 若今年封面另有说明,以今年为准"
        },
        {
          "kr": "🧑‍🏫 **Pras 스터디(East, West 합동 Zoom)**: **Session 9 는 라이브 대신 녹화로 대체**, Session 10 슬라이드와 영상 공유, **다음 라이브는 12/1(화) 기말 리뷰** / 지난 세션 녹화와 연습 자료는 Stats & Pras 왓츠앱 방에 / Pras 시험 팁: p-value 정의는 거의 매년 출제, t 계산엔 JMP 의 SE 를 그대로, JMP 의 \"Prob > F\" 도 p-value",
          "en": "🧑‍🏫 **Pras sessions (joint East/West Zoom)**: **Session 9 is a recording instead of a live session**, Session 10 slides and video have been shared, and **the next live session is the final review on Tue Dec 1** / past recordings and practice sets are in the Stats & Pras WhatsApp group / Pras's exam tips: the p-value definition shows up almost every year, use JMP's SE directly for t, and JMP's \"Prob > F\" is a p-value too",
          "cn": "🧑‍🏫 **Pras 辅导(East、West 联合 Zoom)**:**Session 9 改为录像,不再直播**,Session 10 幻灯片和视频已分享,**下一次直播是 12/1(周二)的期末复习** / 以往录像与练习资料在 Stats & Pras WhatsApp 群 / Pras 考试提示:p-value 定义几乎每年都考,算 t 时直接用 JMP 的 SE,JMP 的 \"Prob > F\" 也是 p-value",
          "new": true
        },
        {
          "kr": "📗 **숙제**: HW1 평균 13.43/16(해설 Files) / HW2 해설 `Statistics 6130 Assignment 2 Solutions.pdf`, 분포 `Distribution of HW 2.png` / ✅ **HW3 채점 공개**(분포는 Files 의 `Distribution of HW 3.png`, 11/22) / **HW4(100점, 12%)**: 11/6 배포, 제출 템플릿 새 판 `prediction_file_template_inst_2.xlsx`(11/24), 큰 다중회귀 예측 경쟁, **Canvas 12/23 23:59 PT**(실라버스는 12/24, Canvas 기준)",
          "en": "📗 **Homework**: HW1 average 13.43/16 (solutions in Files) / HW2 solutions `Statistics 6130 Assignment 2 Solutions.pdf`, distribution `Distribution of HW 2.png` / ✅ **HW3 graded** (distribution: `Distribution of HW 3.png` in Files, Nov 22) / **HW4 (100 pts, 12%)**: handed out Nov 6, new version of the submission template `prediction_file_template_inst_2.xlsx` (Nov 24), a big multiple-regression prediction contest, **due Dec 23, 11:59 PM PT on Canvas** (the syllabus says Dec 24; go by Canvas)",
          "cn": "📗 **作业**:HW1 平均 13.43/16(解答在 Files)/ HW2 解答 `Statistics 6130 Assignment 2 Solutions.pdf`,分布 `Distribution of HW 2.png` / ✅ **HW3 成绩已公布**(分布见 Files 的 `Distribution of HW 3.png`,11/22) / **HW4(100 分,12%)**:11/6 发布,提交模板新版 `prediction_file_template_inst_2.xlsx`(11/24),大型多元回归预测竞赛,**Canvas 12/23 23:59 PT 截止**(大纲写 12/24,以 Canvas 为准)",
          "new": true
        },
        {
          "kr": "🧪 **기말 범위(회귀)의 출발점, Class 5–7**: 최소제곱, 계수 해석과 단위, 변환(log, 1/4 제곱), 잔차 진단(물결 = 자기상관, 부채꼴 = 이분산), 이상값과 leverage, R² 와 RMSE(ŷ ± 2 RMSE), 기울기 신뢰구간과 예측구간(Class 7) / 그 앞의 상관, 공분산, 선형결합의 분산까지가 중간 범위였어요",
          "en": "🧪 **Where the final (regression) starts, Classes 5–7**: least squares, interpreting coefficients and units, transformations (log, quarter power), residual diagnostics (waves = autocorrelation, fan = heteroscedasticity), outliers and leverage, R² and RMSE (ŷ ± 2 RMSE), slope confidence intervals and prediction intervals (Class 7) / correlation, covariance and the variance of linear combinations before that were midterm material",
          "cn": "🧪 **期末范围(回归)的起点,Class 5–7**:最小二乘、系数解读与单位、变换(log、四分之一次方)、残差诊断(波浪 = 自相关,扇形 = 异方差)、异常值与杠杆点、R² 与 RMSE(ŷ ± 2 RMSE)、斜率置信区间与预测区间(Class 7)/ 之前的相关、协方差、线性组合的方差属于期中范围"
        },
        {
          "kr": "🗓 **10회 수업 로드맵**: ✅ C1–C8(9/11–11/6), 중간 10/23 / **C9 12/4 BAUR 6, 7장** / **C10 12/18 복습과 BAUR 11장** / **기말 12/19** / HW4 12/23(Canvas) / ⚠️ **12/4 는 FNCE 기말과 같은 날**",
          "en": "🗓 **10-class roadmap**: ✅ C1–C8 (Sep 11 – Nov 6), midterm Oct 23 / **C9 Dec 4: BAUR ch. 6 and 7** / **C10 Dec 18: review and BAUR ch. 11** / **final Dec 19** / HW4 Dec 23 (Canvas) / ⚠️ **Dec 4 is also the FNCE final**",
          "cn": "🗓 **10 次课路线图**:✅ C1–C8(9/11–11/6),期中 10/23 / **C9 12/4 BAUR 第 6、7 章** / **C10 12/18 复习与 BAUR 第 11 章** / **期末 12/19** / HW4 12/23(Canvas)/ ⚠️ **12/4 与 FNCE 期末同一天**"
        },
        {
          "kr": "⏰ **퀴즈 공개 → 마감(Canvas)**: ✅ Q1, Q2, Q3, Q4 / **Q5 11/28(토) 21:00 → 12/3(목) 23:59** / 모두 PT, 5회 중 최저 1개 제외, 🤖 생성 AI 금지, Canvas 마감이 실라버스와 다르면 **Canvas 기준**",
          "en": "⏰ **Quiz open → due (Canvas)**: ✅ Q1, Q2, Q3, Q4 / **Q5 Sat Nov 28, 9:00 PM → Thu Dec 3, 11:59 PM** / all PT, lowest of 5 dropped, 🤖 no generative AI, and if Canvas differs from the syllabus, **go by Canvas**",
          "cn": "⏰ **测验开放 → 截止(Canvas)**:✅ Q1、Q2、Q3、Q4 / **Q5 11/28(周六)21:00 → 12/3(周四)23:59** / 均为 PT,5 次去掉最低 1 次,🤖 禁用生成式 AI,Canvas 截止与大纲不同时**以 Canvas 为准**"
        },
        {
          "kr": "📏 **규칙** — 시험은 closed book(치트시트 1장 양면만) · 교실에서 LockDown → **12/19 기말에 노트북 필수** · **기말 = BAUR 자료만** · 🤖 퀴즈는 생성 AI 금지, **숙제는 ChatGPT 허용**(다른 기수 자료 사용 금지) · 챗봇 **Lecture Recall** 제공(질문에 \"Waterman\" 을 넣으면 정확)",
          "en": "📏 **Rules** — exams are closed book (one two-sided cheat sheet only) · taken in class on LockDown → **bring a laptop to the Dec 19 final** · **the final covers BAUR material only** · 🤖 no generative AI on quizzes; **ChatGPT is allowed on homework** (but no materials from earlier cohorts) · the **Lecture Recall** chatbot is available (put \"Waterman\" in your question for better answers)",
          "cn": "📏 **规则** — 考试闭卷(仅限 1 张双面小抄)· 在教室用 LockDown 进行 → **12/19 期末必须带笔记本** · **期末只考 BAUR 内容** · 🤖 测验禁用生成式 AI,**作业允许使用 ChatGPT**(但不得使用往届资料)· 提供 **Lecture Recall** 聊天机器人(提问时加上\"Waterman\"更准确)"
        },
        {
          "kr": "🧰 **도구** — **JMP 19**(Canvas 링크, 학생 라이선스 · 관리도는 Preferences ▸ Menu ▸ Legacy Control Chart 체크) · Files 의 data 디렉토리 zip · ⚠️ **LockDown Browser 는 회사 노트북에 설치가 막힐 수 있어 개인 노트북 권장** — 시험 전에 Canvas 의 LockDown 연습 퀴즈로 꼭 테스트",
          "en": "🧰 **Tools** — **JMP 19** (Canvas link, student license · for control charts turn on Preferences ▸ Menu ▸ Legacy Control Chart) · the data-directory zip in Files · ⚠️ **LockDown Browser may be blocked on work laptops, so use a personal one** — test it with the LockDown practice quiz on Canvas before the exam",
          "cn": "🧰 **工具** — **JMP 19**(Canvas 链接,学生许可证 · 控制图需勾选 Preferences ▸ Menu ▸ Legacy Control Chart)· Files 中的数据目录 zip · ⚠️ **公司电脑可能无法安装 LockDown Browser,建议用个人电脑** — 考前务必用 Canvas 上的 LockDown 练习测验测试"
        },
        {
          "kr": "👤 **Richard Waterman** · 108 Steinberg Conference Center · waterman@wharton.upenn.edu · ⚠️ **모든 메일 제목에 \"WEMBA WEST\" 를 넣어달라**고 실라버스에 명시돼 있습니다 · TA 는 **Albert**(숙제 채점자, 이메일 문의) · 수업 녹화와 TA 의 JMP 튜토리얼 영상이 Canvas 에 있습니다",
          "en": "👤 **Richard Waterman** · 108 Steinberg Conference Center · waterman@wharton.upenn.edu · ⚠️ the syllabus asks that you **put \"WEMBA WEST\" in the subject line of every email** · the TA is **Albert** (grades the homework, reachable by email) · class recordings and the TA's JMP tutorial video are on Canvas",
          "cn": "👤 **Richard Waterman** · 108 Steinberg Conference Center · waterman@wharton.upenn.edu · ⚠️ 大纲要求**所有邮件主题须含 \"WEMBA WEST\"** · 助教为 **Albert**(批改作业,可邮件咨询)· 课堂录像与助教的 JMP 教程视频在 Canvas"
        },
        {
          "kr": "🎯 **배점(실라버스 확정): 퀴즈 10%(5회 중 최저 1개 제외) · 숙제 30%(HW1·2·3 각 6% + HW4 12%) · 중간 25% · 기말 35%** · ⚠️ **숙제는 그룹 과제**이고 HW3·4 는 **신용리스크 실데이터로 예측 경쟁**을 합니다 · **결석 4회 초과 시 낙제** · 성적 문의는 반환 후 **1주 이내**만",
          "en": "🎯 **Grading per the syllabus: quizzes 10% (5 quizzes, lowest dropped) · homework 30% (HW1 to 3 at 6% each, HW4 at 12%) · midterm 25% · final 35%** · ⚠️ **homework is group-based**, and HW3 and 4 are a **prediction competition on a real credit-risk data set** · **more than 4 absences and you cannot pass** · grade queries only within **one week** of return",
          "cn": "🎯 **评分(大纲确定):测验10%(5次取最低一次不计)· 作业30%(HW1~3 各6% + HW4 12%)· 期中25% · 期末35%** · ⚠️ **作业为小组作业**,HW3·4 为**基于真实信用风险数据的预测竞赛** · **缺席超过4次即不及格** · 成绩申诉仅限发回后**一周内**"
        },
        {
          "kr": "⚠️ **BAUR(*Business Analysis Using Regression*) ISBN 9780387983561 은 하드카피만 있고 ebook 이 없습니다** — 후반부(Class 5~)와 기말이 전부 이 책입니다",
          "en": "⚠️ **BAUR (*Business Analysis Using Regression*, ISBN 9780387983561) is hard copy only — no ebook** — the second half of the course (Class 5 on) and the final are built on it",
          "cn": "⚠️ **BAUR(*Business Analysis Using Regression*,ISBN 9780387983561)只有纸质版,没有电子书** — 课程后半(第5课起)和期末全部基于此书"
        },
        {
          "kr": "🗂 **Files 에 있는 것** — 기출 Exam 1·2·3(문제·정답·**해설본(annotated)**·분포) + example exam · 슬라이드 `class1~10.slides.2026.pdf` + **`class2~4 … 4up.pdf` 4쪽 인쇄본** · `Quantiles and Q-Q plots.pdf` · **`BBS_All_Assignments.pdf`**(Casebook 숙제 문항 원본) · `Statistics 6130 Assignment 1/2.pdf` · **HW 3 폴더**(팀별 CSV · 지시문) · `Of interest.pdf` · `NormalQuantilePics.pdf`(NQP 모양 읽기) · datasets 폴더 / 최근: **퀴즈 3, 4 분포(11/7)**",
          "en": "🗂 **What is in Files** — past Exams 1–3 (questions, solutions, **annotated solutions**, distributions) plus an example exam · slides `class1–10.slides.2026.pdf` plus **4-up print versions `class2–4 … 4up.pdf`** · `Quantiles and Q-Q plots.pdf` · **`BBS_All_Assignments.pdf`** (the Casebook homework questions) · `Statistics 6130 Assignment 1/2.pdf` · the **HW 3 folder** (team CSVs · instructions) · `Of interest.pdf` · `NormalQuantilePics.pdf` (how to read NQP shapes) · the datasets folder / Recent: **Quiz 3 and 4 distributions (Nov 7)**",
          "cn": "🗂 **Files 中的内容** — 历年 Exam 1·2·3(试题·答案·**批注版答案**·分布)+ 样卷 · 幻灯片 `class1~10.slides.2026.pdf` + **`class2~4 … 4up.pdf` 四合一打印版** · `Quantiles and Q-Q plots.pdf`· **`BBS_All_Assignments.pdf`**(Casebook 作业题原文)· `Statistics 6130 Assignment 1/2.pdf` · **HW 3 文件夹**(各组 CSV · 说明) · `Of interest.pdf` · `NormalQuantilePics.pdf`(NQP 形状解读)· datasets 文件夹 / 最新:**测验 3、4 分数分布(11/7)**"
        },
        {
          "kr": "📗 나머지 2권 — *BBS: A Casebook* 9780387983547 · *Statistics for Business* 3판 9780134497167 (둘 다 ebook 가능)",
          "en": "📗 The other two — *BBS: A Casebook* 9780387983547 · *Statistics for Business*, 3rd ed 9780134497167 (both available as ebooks)",
          "cn": "📗 另两本 — *BBS: A Casebook* 9780387983547 · *Statistics for Business* 第3版 9780134497167(均有电子版)"
        }
      ]
    },
    {
      "code": "MKTG 6110",
      "color": "#c8385f",
      "name": {
        "kr": "Marketing Management · Sharif",
        "en": "Marketing Management · Sharif",
        "cn": "市场营销管理 · Sharif"
      },
      "headline": {
        "kr": "✅ S1–4 완료(11/6–7), 다음 **12/4(금) 4:15–7:15 PM S5–S6(Room 660)**, **12/5(토) S7–S8**, 기말 12/19, 0.5 CU, 📵 노트북과 휴대폰 금지",
        "en": "✅ Sessions 1–4 done (Nov 6–7). Next: **S5–S6 Fri Dec 4, 4:15–7:15 PM (Room 660)**, **S7–S8 Sat Dec 5**, final Dec 19, 0.5 CU, 📵 no laptops or phones",
        "cn": "✅ S1–4 已完成(11/6–7),下一步:**12/4(周五)下午 4:15–7:15 S5–S6(Room 660)**、**12/5(周六)S7–S8**,期末 12/19,0.5 CU,📵 禁用笔记本电脑和手机"
      },
      "points": [
        {
          "kr": "🗓 **12세션 로드맵(실라버스)**: ✅ 11/6 S1 STP, S2 고객 여정과 CLV / ✅ 11/7 S3 Unilever Brazil 케이스, S4 브랜딩 / **12/4(금) S5 Go-to-Market 과 Pivot or Perish 시뮬레이션 온보딩, S6 가격(읽기 없음)** / **12/5(토) S7 Mountain Man Brewing 케이스, S8 게스트 Advait Shinde**(GoGuardian 공동창업자, 전 CEO) / 12/18 S9 프로모션, S10 BeWood 케이스 / **12/19(토) S11 시뮬레이션 디브리프와 정리, S12 기말**",
          "en": "🗓 **12-session roadmap (syllabus)**: ✅ Nov 6 S1 STP, S2 Customer Journey and CLV / ✅ Nov 7 S3 Unilever Brazil case, S4 Branding / **Fri Dec 4: S5 Go-to-Market and Pivot or Perish simulation onboarding, S6 Pricing (no reading)** / **Sat Dec 5: S7 Mountain Man Brewing case, S8 guest Advait Shinde** (GoGuardian co-founder, former CEO) / Dec 18: S9 Promotion, S10 BeWood case / **Sat Dec 19: S11 simulation debrief and wrap-up, S12 final exam**",
          "cn": "🗓 **12 节路线图(大纲)**:✅ 11/6 S1 STP、S2 顾客旅程与 CLV / ✅ 11/7 S3 Unilever Brazil 案例、S4 品牌 / **12/4(周五)S5 Go-to-Market 与 Pivot or Perish 模拟入门,S6 定价(无阅读)** / **12/5(周六)S7 Mountain Man Brewing 案例,S8 嘉宾 Advait Shinde**(GoGuardian 联合创始人、前 CEO)/ 12/18 S9 促销、S10 BeWood 案例 / **12/19(周六)S11 模拟复盘与总结,S12 期末**"
        },
        {
          "kr": "🎯 **배점: 개인 참여 20%, 팀 케이스 참여 10%, 시뮬레이션 성과 10%, 시뮬레이션 보고서 25%, 기말 35%** / 개인 참여는 의견보다 분석, 흐름을 잇는 발언, 잘 듣는 것까지 봅니다(강의와 케이스 토론 모두)",
          "en": "🎯 **Grading: individual participation 20%, team case participation 10%, simulation performance 10%, simulation write-up 25%, final exam 35%** / individual participation rewards analysis over opinion, building on the discussion and listening well, in lectures and case discussions alike",
          "cn": "🎯 **评分:个人参与 20%、小组案例参与 10%、模拟成绩 10%、模拟报告 25%、期末 35%** / 个人参与看重分析而非意见、能承接讨论、善于倾听,讲课与案例讨论都算"
        },
        {
          "kr": "🧩 **케이스 3개(Unilever, Mountain Man, BeWood) 진행 방식**: 팀이 한 장 **Executive Preparation Brief** 를 준비하지만 **걷지도 채점하지도 않아요**(토론 준비용) / 수업 중 **팀을 무작위로 지목**하고, 누가 말하든 **팀원 전원 같은 점수** / **수업 중에는 노트북, 휴대폰, AI 금지**, 준비할 때는 AI 허용 / 토론 흐름: 기회 확인(5C) → 전략 대안(STP) → 결정(4P), 숫자로 뒷받침",
          "en": "🧩 **How the three cases (Unilever, Mountain Man, BeWood) work**: each team prepares a one-page **Executive Preparation Brief**, but it is **neither collected nor graded** (it's for your own prep) / **teams are called at random** in class and **everyone on the team gets the same score**, whoever speaks / **no laptops, phones or AI in class**; AI is fine while preparing / discussion flow: the opportunity (5C) → strategic options (STP) → decisions (4P), backed by numbers",
          "cn": "🧩 **三个案例(Unilever、Mountain Man、BeWood)的进行方式**:每组准备一页 **Executive Preparation Brief**,但**不收也不评分**(用于讨论准备)/ 课上**随机点名小组**,不论谁发言**全组同分** / **课上禁用笔记本电脑、手机与 AI**,准备时可以用 AI / 讨论流程:机会分析(5C)→ 战略选项(STP)→ 决策(4P),用数字支撑"
        },
        {
          "kr": "🎮 **Pivot or Perish 시뮬레이션**: 12/4 Session 5 에서 온보딩, 평가는 'Market Value' 기준 성과 10% + 팀 보고서 25% / 🟡 **보고서 마감이 엇갈립니다**: 교수 공지(11/17)는 팀 결정과 보고서 모두 12/17(목) 자정, Canvas 는 12/17(목) 6:00 PM PT 라 **더 이른 Canvas 시각 기준으로 준비**하세요 / 분량은 실라버스 일정표 2쪽, 부록 가이드 2,500단어 미만 / 시뮬레이션은 12/4 소개 뒤에 열리고 그 전에 낼 것은 없어요 / Files: `Student Guide to Pivot or Perish_Updated.pdf`, `Simulation Write up .docx` / 배경 읽을거리(선택): Barbara Kahn, The Shopping Revolution",
          "en": "🎮 **Pivot or Perish simulation**: onboarding in Session 5 on Dec 4; graded on 'Market Value' performance (10%) plus the team write-up (25%) / 🟡 **The write-up due time conflicts**: the professor's announcement (Nov 17) says team decisions and the write-up are both due Thu Dec 17 at midnight, while Canvas says Thu Dec 17, 6:00 PM PT, so **plan for the earlier Canvas time** / length: 2 pages in the syllabus schedule, under 2,500 words in the appendix guide / the simulation opens after the Dec 4 intro and nothing is due before then / Files: `Student Guide to Pivot or Perish_Updated.pdf`, `Simulation Write up .docx` / optional background: Barbara Kahn, The Shopping Revolution",
          "cn": "🎮 **Pivot or Perish 模拟**:12/4 Session 5 入门,评分为 'Market Value' 表现 10% + 小组报告 25% / 🟡 **报告截止时间不一致**:教授公告(11/17)写小组决策与报告均为 12/17(周四)午夜,Canvas 写 12/17(周四)6:00 PM PT,请**按较早的 Canvas 时间准备** / 篇幅:大纲日程表 2 页,附录指南 2,500 词以内 / 模拟在 12/4 介绍后开放,此前没有要交的内容 / Files:`Student Guide to Pivot or Perish_Updated.pdf`、`Simulation Write up .docx` / 背景阅读(选读):Barbara Kahn, The Shopping Revolution",
          "new": true
        },
        {
          "kr": "📝 **기말(35%) 12/19(토)**: 대면 감독 객관식, **내 노트북으로 Respondus LockDown**(미리 설치, 12/12 9:00 AM Practice Quiz 로 점검), 노트 1장 양면(글자 크기 자유), 개인 응시 / 같은 날 STAT 기말 / 성적 이의는 성적 게시 후 1주 안에만(전체 재채점이라 점수가 오를 수도, 내릴 수도)",
          "en": "📝 **Final exam (35%), Sat Dec 19**: proctored in person, multiple choice, **on your own laptop with Respondus LockDown** (install it beforehand; the Dec 12, 9:00 AM Practice Quiz is the check), one page of notes, both sides, any font size, individual work / the STAT final is the same day / grade disputes only within one week of posting, and the whole item is regraded, so the score can go up or down",
          "cn": "📝 **期末(35%)12/19(周六)**:现场监考选择题,**用自己的笔记本电脑运行 Respondus LockDown**(提前安装,用 12/12 9:00 AM 的 Practice Quiz 测试),可带一页双面笔记(字号不限),独立作答 / 同一天有 STAT 期末 / 成绩申诉须在公布后一周内提出,整份重新评分,分数可能升也可能降"
        },
        {
          "kr": "📵 **교실 규칙**: 노트북, 휴대폰 사용 금지, 태블릿은 평평하게 놓고 필기만(케이스 토론 중에는 태블릿도 금지) / 지정석(첫날 좌석표, 이후 Canvas PDF) / 슬라이드: 전날 'Pre Lecture Slides'(토론용 슬라이드는 빠짐), 수업 후 'Post Lecture Slides'(전체), Files ▸ In Class Materials, 인쇄해 필기 가능",
          "en": "📵 **Classroom rules**: no laptops or phones; tablets only flat for notes (and not during case discussions) / assigned seats (chart on day 1, then a PDF on Canvas) / slides: 'Pre Lecture Slides' the day before (discussion slides left out), 'Post Lecture Slides' after class (everything), under Files ▸ In Class Materials; printing them for notes is fine",
          "cn": "📵 **课堂规则**:禁用笔记本电脑与手机,平板只能平放记笔记(案例讨论时也不能用)/ 固定座位(第一天公布,之后在 Canvas 上传 PDF)/ 幻灯片:课前一天 'Pre Lecture Slides'(不含讨论用页),课后 'Post Lecture Slides'(完整版),位于 Files ▸ In Class Materials,可打印做笔记"
        },
        {
          "kr": "📚 **자료**: 케이스는 Canvas 의 Study.Net, 필수 교재 없음(참고: Chernev, Strategic Marketing Management: The Framework 10판) / **Post Lecture Slides S1&2, S3&4 가 Files 에 올라와 있어요(11/9)**, Unilever 케이스 토론 슬라이드는 게시하지 않아요 / Files: 실라버스, Marketing Math Slides, MKTG 611 Analytic foundations, Mini Cases, Marketing Math Practice Case, Mountain Man Questions / **새 파일 3개(11/17–18)**: `Student Guide to Pivot or Perish_Updated.pdf`, `Simulation Write up .docx`, `Case Preparation Materials.pptx` / **Mountain Man 케이스는 12/5 수업에서 팀마다 질문 1개**(교수 공지 11/17)",
          "en": "📚 **Materials**: cases on Study.Net in Canvas; no required textbook (reference: Chernev, Strategic Marketing Management: The Framework, 10th ed.) / **Post Lecture Slides for S1&2 and S3&4 are in Files (Nov 9)**; the Unilever case discussion slides are not posted / Files: syllabus, Marketing Math Slides, MKTG 611 Analytic foundations, Mini Cases, Marketing Math Practice Case, Mountain Man Questions / **three new files (Nov 17–18)**: `Student Guide to Pivot or Perish_Updated.pdf`, `Simulation Write up .docx`, `Case Preparation Materials.pptx` / **for the Mountain Man case, the professor asks each team one question in class on Dec 5** (announcement, Nov 17)",
          "cn": "📚 **资料**:案例在 Canvas 的 Study.Net,无指定教材(参考:Chernev, Strategic Marketing Management: The Framework 第 10 版)/ **S1&2、S3&4 的 Post Lecture Slides 已上传到 Files(11/9)**,Unilever 案例讨论幻灯片不公开 / Files:大纲、Marketing Math Slides、MKTG 611 Analytic foundations、Mini Cases、Marketing Math Practice Case、Mountain Man Questions / **3 个新文件(11/17–18)**:`Student Guide to Pivot or Perish_Updated.pdf`、`Simulation Write up .docx`、`Case Preparation Materials.pptx` / **Mountain Man 案例:12/5 课上每组一个问题**(教授公告 11/17)",
          "new": true
        },
        {
          "kr": "👤 **Marissa Sharif** 교수, masharif@wharton.upenn.edu / TA 는 2년 차 MBA 인 Divanshu Kapila, Dan Menendez, 우리 코호트 TA 와 오피스아워는 첫날 소개 후 Canvas 에 / 팀 무임승차가 있으면 교수에게 메일, 동료 평가로 팀 과제 점수에 반영",
          "en": "👤 **Professor Marissa Sharif**, masharif@wharton.upenn.edu / TAs are second-year MBAs Divanshu Kapila and Dan Menendez; our cohort's TA and office hours are introduced on day 1 and posted on Canvas / if someone free-rides, email the professor and she will run a peer evaluation that feeds into team grades",
          "cn": "👤 **Marissa Sharif** 教授,masharif@wharton.upenn.edu / 助教为二年级 MBA Divanshu Kapila、Dan Menendez,本班助教与答疑时间第一天介绍后公布在 Canvas / 若有人搭便车,发邮件给教授,她会发同伴互评,计入小组作业成绩"
        },
        {
          "kr": "📌 세분화·타겟팅·브랜딩·가격·유통·프로모션을 케이스 중심으로 다루는 코어 과목 · **Marketing 계열 상위 과목의 선수 과목**입니다",
          "en": "📌 The core marketing course, taught largely through cases · it is also the **prerequisite for most upper-level marketing electives**",
          "cn": "📌 市场营销核心课,以案例为主 · 也是**多数高阶营销选修课的先修课**"
        }
      ]
    }
  ],
  "blockWeek": {
    "note": {
      "kr": "듣는 과목은 사람마다 달라요. 내 과목의 ADD, DROP, P/F 마감과 대기 순번은 **Course Match 의 과목 설명줄**에서 확인하세요 / CU, 전공, P/F 같은 일반 원칙은 위의 **\"블록위크가 뭔가요?\"** 를 펼쳐 보세요 / 블록위크 달력: `Cal_51_All_BW_V19_11202026.pdf`(Cohort Communication ▸ Files ▸ Classes - Block Week), 과목별 일정표(CMQ), 실라버스, Booklist 도 같은 폴더의 학기별 하위 폴더에 있어요",
      "en": "Everyone takes different courses. Check your own course's ADD, DROP and P/F deadlines and waitlist spot on **its line in Course Match** / for the general rules on CU, majors and Pass/Fail, open **\"What is a block week?\"** above / block week calendar: `Cal_51_All_BW_V19_11202026.pdf` (Cohort Communication ▸ Files ▸ Classes - Block Week); course schedules (CMQ), syllabi and the booklist sit in that folder's per-term subfolders",
      "cn": "每个人选的课都不同。自己课程的加课、退课、P/F 截止与候补排位请在 **Course Match 的课程说明**中查看 / CU、专业、P/F 等一般规则请展开上方的 **\"Block Week 是什么?\"** / Block Week 日历:`Cal_51_All_BW_V19_11202026.pdf`(Cohort Communication ▸ Files ▸ Classes - Block Week),各课日程表(CMQ)、教学大纲和书单在同一文件夹的各学期子文件夹里"
    },
    "options": [
      {
        "code": "11/30–12/3",
        "title": {
          "kr": "가을 블록위크 (11/30–12/3)",
          "en": "Fall block week (Nov 30 – Dec 3)",
          "cn": "秋季 Block Week(11/30–12/3)"
        },
        "meta": {
          "kr": "진행 주간 / P/F, DROP 은 과목별(CMQ 확인)",
          "en": "In session this week / P/F and DROP vary by course (see the CMQ)",
          "cn": "本周上课 / P/F 与退课因课程而异(见 CMQ)"
        },
        "desc": {
          "kr": "**4일 모두 대면 출석이 필수인 과목**이 있어요. 과목별 일정표(CMQ)는 Cohort Communication ▸ Files 에 게시돼 있고, P/F 와 DROP 마감도 과목마다 달라 CMQ 에서 확인하세요 / **사전 과제와 날마다 마감이 있는 과목**이 있으니 내 과목의 Canvas 를 확인하세요 / ADD 마감(11/27) 뒤에 드랍하면 **W** 가 될 수 있어요",
          "en": "**Some courses require in-person attendance on all four days.** Each course's schedule (CMQ) is posted in Cohort Communication ▸ Files, and P/F and DROP deadlines differ by course, so check the CMQ / **Some courses have pre-work and daily deadlines**, so check your course's Canvas site / dropping after the ADD deadline (Nov 27) can result in a **W**",
          "cn": "**有的课程要求 4 天全部现场出席**。各课程日程表(CMQ)已发布在 Cohort Communication ▸ Files,P/F 与退课截止也因课程而异,请查看 CMQ / **有的课程有课前作业和每日截止**,请查看自己课程的 Canvas / 加课截止(11/27)之后退课可能记 **W**"
        },
        "new": true
      },
      {
        "code": "12/14–16",
        "title": {
          "kr": "가을 블록위크 (12/14–16)",
          "en": "Fall block week (Dec 14–16)",
          "cn": "秋季 Block Week(12/14–16)"
        },
        "meta": {
          "kr": "ADD 마감 12/11(금) 9 AM PT / P/F, DROP 은 과목별(CMQ 확인)",
          "en": "ADD deadline Fri Dec 11, 9 AM PT / P/F and DROP vary by course (see the CMQ)",
          "cn": "加课截止 12/11(周五)PT 上午9点 / P/F 与退课因课程而异(见 CMQ)"
        },
        "desc": {
          "kr": "가을 마지막 블록위크예요. **모든 날 대면 출석이 필수인 과목**이 있어요. 과목별 일정표(CMQ)는 Cohort Communication ▸ Files 에 있고, P/F 와 DROP 마감은 CMQ 에서 확인하세요",
          "en": "The last fall block week. **Some courses require in-person attendance on every day.** Each course's schedule (CMQ) is in Cohort Communication ▸ Files; check P/F and DROP deadlines there",
          "cn": "秋季最后一个 Block Week。**有的课程要求每天现场出席**。各课程日程表(CMQ)在 Cohort Communication ▸ Files,P/F 与退课截止请在 CMQ 查看"
        }
      },
      {
        "code": "May 2027",
        "new": true,
        "title": {
          "kr": "2027년 5월 블록위크 재신청",
          "en": "May 2027 block week re-registration",
          "cn": "2027 年 5 月 Block Week 重新报名"
        },
        "meta": {
          "kr": "마감 12/2(수) 12:00 PT(15:00 ET), WEMBA 신청 양식으로",
          "en": "Due Wed Dec 2, 12:00 noon PT (3 PM ET), on the WEMBA registration form",
          "cn": "截止 12/2(周三)12:00 PT(15:00 ET),通过 WEMBA 报名表"
        },
        "desc": {
          "kr": "**Developing AI Products 는 열리지 않고**, 같은 날짜(5/3–6, SF)에 **MGMT 7730 Managing Organizational Change in the Age of AI** 가 새로 열려요(11/19 공지). 그래서 이전 양식의 5월 신청은 무효이고 **다시 내야 추첨 대상** / 5월 선택지: FNCE 8010(PHL), MGMT 7730(SF, 5/3–6), MGMT 8160(SF, 5/4–6), OIDD 6670(PHL), STAT 7250(PHL), 최종 목록과 날짜는 <a href=\"https://apps.wharton.upenn.edu/student-tools/coursereg/\" target=\"_blank\" rel=\"noopener\">신청 양식 ↗</a>과 블록위크 달력에서 확인 / 그룹당 1과목, 관심 없으면 No Choice / 2년차 우선 추첨 / P/F 로 들으면 전공 불인정",
          "en": "**Developing AI Products will not be offered**; **MGMT 7730 Managing Organizational Change in the Age of AI** takes its place on the same dates (May 3–6, SF) (Nov 19 announcement). May requests on the previous form are therefore disregarded, and **you must submit again to be in the lottery** / May options: FNCE 8010 (PHL), MGMT 7730 (SF, May 3–6), MGMT 8160 (SF, May 4–6), OIDD 6670 (PHL), STAT 7250 (PHL); confirm the final list and dates on the <a href=\"https://apps.wharton.upenn.edu/student-tools/coursereg/\" target=\"_blank\" rel=\"noopener\">registration form ↗</a> and the block week calendar / one course per group, No Choice if none / second-years get lottery priority / Pass/Fail does not count toward a major",
          "cn": "**Developing AI Products 不再开设**,同一日期(5/3–6,SF)改开 **MGMT 7730 Managing Organizational Change in the Age of AI**(11/19 公告)。因此旧表的 5 月申请作废,**需重新提交才能参加抽签** / 5 月可选:FNCE 8010(PHL)、MGMT 7730(SF,5/3–6)、MGMT 8160(SF,5/4–6)、OIDD 6670(PHL)、STAT 7250(PHL),最终课程和日期请以<a href=\"https://apps.wharton.upenn.edu/student-tools/coursereg/\" target=\"_blank\" rel=\"noopener\">报名表 ↗</a>和 Block Week 日历为准 / 每组一门,不感兴趣选 No Choice / 二年级抽签优先 / P/F 不计入专业"
        }
      },
      {
        "code": "Spring 2027",
        "new": true,
        "title": {
          "kr": "2027 봄 블록위크 Add/Drop (Course Match)",
          "en": "Spring 2027 block week Add/Drop (Course Match)",
          "cn": "2027 春季 Block Week 加退课(Course Match)"
        },
        "meta": {
          "kr": "현재 창은 12/1(화) 23:59 ET(20:59 PT)에 닫힘 (Course Match 화면 기준, 11/27 확인)",
          "en": "The current window closes Tue Dec 1, 11:59 PM ET (8:59 PM PT) (per the Course Match screen, checked Nov 27)",
          "cn": "当前窗口于 12/1(周二)23:59 ET(20:59 PT)关闭(依 Course Match 页面,11/27 确认)"
        },
        "desc": {
          "kr": "봄 블록위크 지망 접수는 11/16 에 끝났고, 자리 배정 결과는 신청한 학생에게 메일로 갔어요. **Add/Drop 은 Course Match 에서 진행 중**(11/23 오픈, Cohort Communication 공지 11/20) / **1–4월 블록위크**는 남은 자리에 등록하거나 대기를 걸 수 있어요 / 5월은 위의 재신청 양식으로 / SF 52 는 OIDD 6930 Influence 신청 불가 / 과목 첫날 10일 전까지는 벌점 없이 취소, 그 뒤는 W / 과목별 마감은 Course Match 의 과목 설명줄에서 확인",
          "en": "Spring block week preferences closed on Nov 16, and seat results were emailed to students who applied. **Add/Drop is under way in Course Match** (opened Nov 23; Cohort Communication announcement, Nov 20) / for the **January–April block weeks** you can add a course with open seats or join a waitlist / May goes through the re-registration form above / SF 52 cannot take OIDD 6930 Influence / you can cancel without penalty up to 10 days before the first day, after that it is a W / check each course's deadlines on its description line in Course Match",
          "cn": "春季 Block Week 志愿已于 11/16 截止,名额分配结果已邮件通知申请的同学。**加退课正在 Course Match 进行**(11/23 开放,Cohort Communication 公告 11/20) / **1–4 月的 Block Week** 可以选剩余名额或排候补 / 5 月请用上面的重新报名表 / SF 52 不能选 OIDD 6930 Influence / 开课首日 10 天前可无惩罚取消,之后记 W / 各课程截止请看 Course Match 的课程说明行"
        }
      }
    ]
  },
  "blockWeekGuide": {
    "id": "bw-guide",
    "title": {
      "kr": "❓ 블록위크가 뭔가요? 졸업 요건과 신청 방법 한눈에",
      "en": "❓ What is a block week? Graduation credits and how to sign up, at a glance",
      "cn": "❓ Block Week 是什么?毕业学分与报名方式一览"
    },
    "sub": {
      "kr": "누구에게나 해당하는 일반 설명이에요. 이번 학기 일정과 마감은 아래 카드에 있어요",
      "en": "General background that applies to everyone. This term's dates and deadlines are in the cards below",
      "cn": "适用于所有人的一般说明。本学期的日期与截止请看下方卡片"
    },
    "sections": [
      {
        "h": {
          "kr": "블록위크란",
          "en": "What it is",
          "cn": "Block Week 是什么"
        },
        "items": [
          {
            "kr": "격주 수업 주말과 별개로, **평일 3–4일 동안 한 과목을 몰아서 듣는 선택과목**이에요. 보통 **0.5 CU** 이고, 필라델피아(PHL)와 샌프란시스코(SF) 캠퍼스에서 열려요. 두 곳을 섞어 들어도 돼요",
            "en": "Separate from the alternating class weekends: **an elective packed into 3–4 weekdays**. Usually **0.5 CU**, held on the Philadelphia (PHL) and San Francisco (SF) campuses, and you can take courses at either",
            "cn": "独立于隔周的上课周末:**在 3–4 个工作日内集中上完一门选修课**。通常 **0.5 CU**,在费城(PHL)和旧金山(SF)校区开课,两地可以混选"
          },
          {
            "kr": "비슷한 프로그램: **IBW**(Integrated Block Week, 캠퍼스 밖 다른 도시에서 하는 블록위크), **GMC**(Global Modular Course, 겨울과 봄 방학에 해외에서 하는 수업, 지원 에세이 필요), **GIP**(Global Immersion Program, P/F 로만 수강). 모두 0.5 CU 예요",
            "en": "Close cousins: **IBW** (Integrated Block Week, a block week held in another city off campus), **GMC** (Global Modular Course, taught abroad over winter and spring break, application essay required) and **GIP** (Global Immersion Program, Pass/Fail only). Each is 0.5 CU",
            "cn": "类似项目:**IBW**(Integrated Block Week,在校区以外的城市上的 Block Week)、**GMC**(Global Modular Course,寒假和春假在海外上课,申请需写短文)、**GIP**(Global Immersion Program,只能 P/F)。都是 0.5 CU"
          },
          {
            "kr": "이름이 비슷한 **GBW**(Global Business Week, 0.5 CU)는 2학년 때 모두가 가는 필수 과정이라 블록위크와는 달라요",
            "en": "**GBW** (Global Business Week, 0.5 CU) sounds similar but is the required trip everyone takes in year two, not a block week",
            "cn": "名字相近的 **GBW**(Global Business Week,0.5 CU)是二年级所有人都参加的必修行程,不是 Block Week"
          },
          {
            "kr": "비용: 22.0 CU 안에서는 등록금이 더 붙지 않아요. 다만 블록위크, IBW, GMC, GIP 의 **숙박은 본인 부담**이고, IBW, GMC, GIP 는 여행 패키지 비용이 따로 있어요",
            "en": "Cost: no extra tuition within 22.0 CU. **Lodging is on you** for block weeks, IBWs, GMCs and GIPs, and IBWs, GMCs and GIPs also carry a travel package fee",
            "cn": "费用:22.0 CU 以内不加收学费。但 Block Week、IBW、GMC、GIP 的**住宿自理**,IBW、GMC、GIP 另有旅行套餐费"
          }
        ]
      },
      {
        "h": {
          "kr": "졸업 요건과의 연결 (SF 52 기준)",
          "en": "How it ties to graduation (SF 52)",
          "cn": "与毕业要求的关系(SF 52)"
        },
        "table": [
          [
            {
              "kr": "코어 과목 (Term 1–3)",
              "en": "Core courses (Terms 1–3)",
              "cn": "核心课(Term 1–3)"
            },
            "9.5 CU",
            ""
          ],
          [
            {
              "kr": "주말 선택과목 (Term 4–6)",
              "en": "Weekend electives (Terms 4–6)",
              "cn": "周末选修课(Term 4–6)"
            },
            "8.0 CU",
            {
              "kr": "Term 4 3.0, Term 5 3.0, Term 6 2.0",
              "en": "Term 4 3.0, Term 5 3.0, Term 6 2.0",
              "cn": "Term 4 3.0,Term 5 3.0,Term 6 2.0"
            }
          ],
          [
            {
              "kr": "Global Business Week (2학년)",
              "en": "Global Business Week (year two)",
              "cn": "Global Business Week(二年级)"
            },
            "0.5 CU",
            ""
          ],
          [
            {
              "kr": "정규 수업 주말로 채워지는 합계",
              "en": "Subtotal covered by the regular class weekends",
              "cn": "常规上课周末合计"
            },
            "18.0 CU",
            ""
          ],
          [
            {
              "kr": "**내가 골라 채우는 나머지**",
              "en": "**The rest, which you choose**",
              "cn": "**其余部分,自己选择**"
            },
            "**1.0 CU**",
            {
              "kr": "블록위크 2개면 채워져요",
              "en": "two block weeks cover it",
              "cn": "两个 Block Week 即可补足"
            }
          ],
          [
            {
              "kr": "졸업 요건",
              "en": "Required to graduate",
              "cn": "毕业要求"
            },
            "19.0 CU",
            ""
          ]
        ],
        "items": [
          {
            "kr": "나머지 1.0 CU 는 **블록위크, IBW, GMC, GIP, Independent Study(ISP), 주말 선택과목 추가** 같은 것으로 채워요",
            "en": "The remaining 1.0 CU can come from **block weeks, IBWs, GMCs, GIPs, an Independent Study (ISP) or extra weekend electives**",
            "cn": "其余 1.0 CU 可以用 **Block Week、IBW、GMC、GIP、Independent Study(ISP)或多修周末选修课**来补"
          },
          {
            "kr": "**추가 등록금 없이 22.0 CU 까지** 들을 수 있어서, 19.0 을 채운 뒤에도 블록위크를 더 들을 수 있어요. 청강(official audit)과 W 도 22.0 한도에 들어가요",
            "en": "You may take **up to 22.0 CU with no extra tuition**, so more block weeks are possible beyond 19.0. Official audits and W grades also count toward the 22.0 cap",
            "cn": "**不加学费最多可修 22.0 CU**,修满 19.0 之后还可以多上 Block Week。正式旁听(official audit)和 W 也计入 22.0 上限"
          },
          {
            "kr": "Corporate Finance 를 0.5 CU 과목(FNCE 6210)으로 들으면 코어가 9.0 CU 가 되고, 그만큼을 0.5 CU 선택과목으로 채워요",
            "en": "If you take Corporate Finance as the 0.5 CU course (FNCE 6210), the core is 9.0 CU and a 0.5 CU elective makes up the difference",
            "cn": "如果 Corporate Finance 选 0.5 CU 的课(FNCE 6210),核心课为 9.0 CU,差额用一门 0.5 CU 选修课补上"
          }
        ]
      },
      {
        "h": {
          "kr": "신청 흐름",
          "en": "How sign-up works",
          "cn": "报名流程"
        },
        "items": [
          {
            "kr": "**1. 신청 양식**: 학기마다 Cohort Communication 공지와 함께 WEMBA 신청 양식이 열려요. 양식의 그룹(같은 주)마다 **1과목만** 고르고, 관심이 없으면 No Choice 를 골라요",
            "en": "**1. Registration form**: each term a WEMBA form opens with a Cohort Communication announcement. Pick **one course per group** (same week) on the form, or No Choice",
            "cn": "**1. 报名表**:每学期随 Cohort Communication 通知开放 WEMBA 报名表。表中每个分组(同一周)**只能选 1 门**,不感兴趣就选 No Choice"
          },
          {
            "kr": "**2. 추첨**: 신청이 정원을 넘으면 추첨해요. **2학년이 먼저**이고 1학년은 그 뒤 대기 순번을 받아요. 기간 안에 양식을 낸 사람만 추첨에 들어가요",
            "en": "**2. Lottery**: oversubscribed courses go to a lottery. **Second-years go first**, and first-years are waitlisted after them. Only students who filed the form on time are in the lottery",
            "cn": "**2. 抽签**:报名超额时抽签。**二年级优先**,一年级排在其后候补。只有在期限内提交报名表的人才参加抽签"
          },
          {
            "kr": "**3. Course Match Add/Drop**: 배정이 끝나면 Course Match 에서 남은 자리에 등록하거나 대기를 걸어요. 양식을 놓쳤어도 여기서 신청할 수 있지만 대기는 맨 뒤예요",
            "en": "**3. Course Match add/drop**: after seats are assigned, use Course Match to add a course with open seats or join a waitlist. You can still get in here if you missed the form, but you go to the back of the waitlist",
            "cn": "**3. Course Match 加退课**:名额分配后,在 Course Match 里加入有空位的课或排候补。错过报名表也可以在这里报名,但候补排在最后"
          },
          {
            "kr": "블록위크가 정규 수업 주말과 겹치면 그 과목은 신청할 수 없어요. 정규 수업 출석이 먼저예요",
            "en": "You may not take a block week that overlaps a regular class weekend. The regular class comes first",
            "cn": "与常规上课周末冲突的 Block Week 不能报名,常规课出勤优先"
          }
        ]
      },
      {
        "h": {
          "kr": "알아 둘 규칙",
          "en": "Rules worth knowing",
          "cn": "需要知道的规则"
        },
        "items": [
          {
            "kr": "**P/F**: P/F 로 들은 과목은 **전공에 인정되지 않아요**. P/F 는 텀당 선택과목 1.0 CU 까지이고, 블록위크의 P/F 신청은 과목 첫날까지만 받아요. Pass 는 GPA 에서 빠지고 Fail 은 F 로 들어가요",
            "en": "**Pass/Fail**: a course taken Pass/Fail **does not count toward a major**. You may take up to 1.0 CU of electives Pass/Fail per term, and for a block week you must choose it by day one. A Pass stays out of your GPA; a Fail counts as an F",
            "cn": "**P/F**:以 P/F 修读的课**不计入专业**。每学期最多 1.0 CU 选修课可选 P/F,Block Week 的 P/F 只能在开课第一天之前申请。Pass 不计入 GPA,Fail 按 F 计入"
          },
          {
            "kr": "**ADD 와 DROP**: 과목마다 마감이 따로 있어요(학기별 ADD/DROP 안내문과 Course Match 의 과목 설명줄). **DROP 마감 뒤에 빼면 성적표에 W** 가 남아요",
            "en": "**ADD and DROP**: each course has its own deadlines (see the term's ADD/DROP instructions and the course line in Course Match). **Dropping after the DROP deadline leaves a W** on your transcript",
            "cn": "**加课与退课**:每门课有各自的截止时间(见各学期的 ADD/DROP 说明和 Course Match 的课程说明)。**过了退课截止再退,成绩单上会记 W**"
          },
          {
            "kr": "**전공은 선택이에요.** 전공은 코어 외 4 CU, 컨센트레이션은 3 CU 가 기본이고 세부 요건은 학과마다 달라요(<a href=\"https://mba-inside.wharton.upenn.edu/majors-2/\" target=\"_blank\" rel=\"noopener\">MBA Inside 전공 목록 ↗</a>). 전공 신청은 마지막 학기(Term 6)가 시작된 뒤, 마지막 수업 2주 전까지 해요",
            "en": "**A major is optional.** A major takes 4 CU beyond the core and a concentration 3 CU, with details set by each department (<a href=\"https://mba-inside.wharton.upenn.edu/majors-2/\" target=\"_blank\" rel=\"noopener\">MBA Inside majors list ↗</a>). You request a major once your last term (Term 6) starts, no later than two weeks before the last day of class",
            "cn": "**专业是可选的。**专业一般需核心课外 4 CU,方向(concentration)需 3 CU,具体要求由各系决定(<a href=\"https://mba-inside.wharton.upenn.edu/majors-2/\" target=\"_blank\" rel=\"noopener\">MBA Inside 专业列表 ↗</a>)。专业申请在最后一个学期(Term 6)开始后提交,最迟在最后一堂课两周前"
          }
        ]
      }
    ],
    "source": {
      "kr": "출처: WEMBA 52 Resource Guide(7/30 판)와 Cohort Communication 공지. 개인별 이수 현황과 전공 인정은 Class Manager 에게 확인하세요",
      "en": "Source: WEMBA 52 Resource Guide (Jul 30 edition) and Cohort Communication announcements. Check your own credit count and what counts toward your major with your class manager",
      "cn": "来源:WEMBA 52 Resource Guide(7/30 版)和 Cohort Communication 通知。个人学分进度与专业认定请向 Class Manager 确认"
    }
  },
  "blockWeekDetail": [
    {
      "id": "oidd6140-2026-11",
      "nav": {
        "kr": "🧩 Innovation BW",
        "en": "🧩 Innovation BW",
        "cn": "🧩 Innovation BW"
      },
      "title": {
        "kr": "🧩 블록위크: OIDD 6140 Innovation (11/30–12/3), 수강자만 펼쳐 보세요",
        "en": "🧩 Block week: OIDD 6140 Innovation (Nov 30 – Dec 3), open only if you are taking it",
        "cn": "🧩 Block Week:OIDD 6140 Innovation(11/30–12/3),仅选课同学展开查看"
      },
      "sub": {
        "kr": "Serguei Netessine 교수, 0.5 CU, SF 캠퍼스 **Room 660**, 4일 모두 대면 / **100점 만점(개인 50점, 팀 50점), 기말시험 없음** / 아래 시각은 모두 PT",
        "en": "Prof. Serguei Netessine, 0.5 CU, SF campus **Room 660**, in person all four days / **100 points in total (50 individual, 50 team), no final exam** / all times below are PT",
        "cn": "Serguei Netessine 教授,0.5 CU,SF 校区 **Room 660**,4 天全部现场上课 / **满分 100 分(个人 50 分,团队 50 分),没有期末考试** / 以下时间均为 PT"
      },
      "schedule": [
        {
          "day": {
            "kr": "11/30(월)",
            "en": "Mon Nov 30",
            "cn": "11/30(周一)"
          },
          "time": "14:00–17:00",
          "topic": {
            "kr": "Session 1: 과목 소개, Idea Generation I (점심 12:30부터)",
            "en": "Session 1: course intro, Idea Generation I (lunch from 12:30)",
            "cn": "Session 1:课程介绍、Idea Generation I(午餐 12:30 起)"
          }
        },
        {
          "day": {
            "kr": "12/1(화)",
            "en": "Tue Dec 1",
            "cn": "12/1(周二)"
          },
          "time": "09:00–17:30",
          "topic": {
            "kr": "S2: Idea Generation II, Opportunity Evaluation, IdeaSpark / S3: 피치 준비, Opportunity Pitch, Customer Discovery",
            "en": "S2: Idea Generation II, Opportunity Evaluation, IdeaSpark / S3: pitch prep, Opportunity Pitches, Customer Discovery",
            "cn": "S2:Idea Generation II、Opportunity Evaluation、IdeaSpark / S3:路演准备、Opportunity Pitch、Customer Discovery"
          }
        },
        {
          "day": {
            "kr": "12/2(수)",
            "en": "Wed Dec 2",
            "cn": "12/2(周三)"
          },
          "time": "09:00–16:30",
          "topic": {
            "kr": "S4: Product-market fit / S5: Concept Pitch, Venture risk",
            "en": "S4: product-market fit / S5: Concept Pitches, venture risk",
            "cn": "S4:Product-market fit / S5:Concept Pitch、Venture risk"
          }
        },
        {
          "day": {
            "kr": "12/3(목)",
            "en": "Thu Dec 3",
            "cn": "12/3(周四)"
          },
          "time": "09:00–15:30",
          "topic": {
            "kr": "S6: Experimentation, 최종 피치 준비 / S7: Investor Pitch, 마무리",
            "en": "S6: experimentation, final pitch prep / S7: Investor Pitches, wrap-up",
            "cn": "S6:Experimentation、最终路演准备 / S7:Investor Pitch、总结"
          }
        }
      ],
      "scheduleNote": {
        "kr": "12/1–3 은 오전 09:00–12:00, 오후 13:30 시작, 아침은 08:00부터 (학교 일정표 CMQ 기준)",
        "en": "Dec 1–3: morning 09:00–12:00, afternoon starts 13:30, breakfast from 08:00 (per the school schedule, CMQ)",
        "cn": "12/1–3:上午 09:00–12:00,下午 13:30 开始,早餐 08:00 起(依学校日程表 CMQ)"
      },
      "deadlines": [
        {
          "day": {
            "kr": "11/30(월)",
            "en": "Mon Nov 30",
            "cn": "11/30(周一)"
          },
          "time": "09:30",
          "name": "Read Course Policies and Grading",
          "note": {
            "kr": "개인, 1점 / 수업 정책을 읽고 \"I agree\" 를 글로 제출, 약 10분",
            "en": "individual, 1 pt / read the class policies and submit \"I agree\" as text, about 10 minutes",
            "cn": "个人,1 分 / 阅读课程政策并以文字提交 \"I agree\",约 10 分钟"
          }
        },
        {
          "day": {
            "kr": "11/30(월)",
            "en": "Mon Nov 30",
            "cn": "11/30(周一)"
          },
          "time": "09:30",
          "name": "Add Blogs, New Business Ideas (ungraded)",
          "note": {
            "kr": "무채점 2건 / 추천 블로그 구독, 사업 아이디어 미리 생각해 두기",
            "en": "two ungraded items / follow the suggested blogs and start thinking of business ideas",
            "cn": "两项不计分 / 订阅推荐博客,提前想一些创业点子"
          }
        },
        {
          "day": {
            "kr": "12/1(화)",
            "en": "Tue Dec 1",
            "cn": "12/1(周二)"
          },
          "time": "09:00",
          "name": "Opportunity Generation I",
          "note": {
            "kr": "개인, 5점 / 기회 10개 이상(아이디어 트리거 5종 이상), 각각 제목과 50단어 설명, 글로 제출",
            "en": "individual, 5 pts / at least 10 opportunities using 5 or more idea triggers, each with a title and a 50-word description, text entry",
            "cn": "个人,5 分 / 至少 10 个机会(用到 5 种以上 idea trigger),每个写标题和 50 词说明,文字提交"
          }
        },
        {
          "day": {
            "kr": "12/1(화)",
            "en": "Tue Dec 1",
            "cn": "12/1(周二)"
          },
          "time": "12:00",
          "name": "Opportunity Generation II",
          "note": {
            "kr": "개인, 5점 / 10개 더(누적 20개), 같은 형식",
            "en": "individual, 5 pts / 10 more (20 in total), same format",
            "cn": "个人,5 分 / 再写 10 个(累计 20 个),格式相同"
          }
        },
        {
          "day": {
            "kr": "12/1(화)",
            "en": "Tue Dec 1",
            "cn": "12/1(周二)"
          },
          "time": "12:00",
          "name": "IdeaSpark - Submit 5 Ideas",
          "note": {
            "kr": "개인, 10점 / 가장 좋은 5개 이상을 IdeaSpark 에 하나씩 등록, Canvas 에만 내면 점수 없음",
            "en": "individual, 10 pts / enter your best 5 or more into IdeaSpark, one entry each; submitting on Canvas alone earns no credit",
            "cn": "个人,10 分 / 把最好的 5 个以上逐条录入 IdeaSpark,只在 Canvas 提交不得分"
          }
        },
        {
          "day": {
            "kr": "12/1(화)",
            "en": "Tue Dec 1",
            "cn": "12/1(周二)"
          },
          "time": "13:25",
          "name": "IdeaSpark - Rate 100 Ideas",
          "note": {
            "kr": "개인, 9점 / 점심 시간에 100개 이상 평가(5개 넘게 냈다면 낸 개수의 20배)",
            "en": "individual, 9 pts / rate at least 100 ideas over lunch (20 times your own count if you entered more than 5)",
            "cn": "个人,9 分 / 午餐时间评价至少 100 个点子(若提交超过 5 个,则为提交数的 20 倍)"
          }
        },
        {
          "day": {
            "kr": "12/1(화)",
            "en": "Tue Dec 1",
            "cn": "12/1(周二)"
          },
          "time": "14:25",
          "name": "Opportunity Pitch",
          "note": {
            "kr": "개인, 15점 / 55초 발표, 슬라이드 정확히 1장(PDF, 16:9, 이름 표기, 글자 24pt 이상), 원고 읽기 금지",
            "en": "individual, 15 pts / 55-second pitch, exactly one slide (PDF, 16:9, your name on it, no text under 24 pt), no reading from notes",
            "cn": "个人,15 分 / 55 秒路演,只能 1 页幻灯片(PDF,16:9,写上姓名,字号不小于 24pt),不能照稿念"
          }
        },
        {
          "day": {
            "kr": "12/2(수)",
            "en": "Wed Dec 2",
            "cn": "12/2(周三)"
          },
          "time": "09:00",
          "name": "Customer Discovery",
          "note": {
            "kr": "각자 제출, 5점 / 질문 5개짜리 설문, 인터뷰 5건 이상(수업 중 2건, 수업 뒤 3건), 질문과 메모를 함께 업로드",
            "en": "submitted individually, 5 pts / a 5-question questionnaire and at least 5 interviews (2 in class, 3 after), upload questions and notes together",
            "cn": "各自提交,5 分 / 5 个问题的问卷,至少 5 次访谈(课上 2 次,课后 3 次),问题和记录一起上传"
          }
        },
        {
          "day": {
            "kr": "12/2(수)",
            "en": "Wed Dec 2",
            "cn": "12/2(周三)"
          },
          "time": "10:30",
          "name": "Value Proposition Canvas",
          "note": {
            "kr": "2인 팀, 5점 / PDF",
            "en": "team of two, 5 pts / PDF",
            "cn": "2 人团队,5 分 / PDF"
          }
        },
        {
          "day": {
            "kr": "12/2(수)",
            "en": "Wed Dec 2",
            "cn": "12/2(周三)"
          },
          "time": "12:00",
          "name": "Business Model Canvas",
          "note": {
            "kr": "2인 팀, 5점 / PDF",
            "en": "team of two, 5 pts / PDF",
            "cn": "2 人团队,5 分 / PDF"
          }
        },
        {
          "day": {
            "kr": "12/2(수)",
            "en": "Wed Dec 2",
            "cn": "12/2(周三)"
          },
          "time": "13:25",
          "name": "Concept Pitch",
          "note": {
            "kr": "2인 팀, 15점 / 최대 120초, 팀에서 한 명만 제출, 원고 읽기 금지",
            "en": "team of two, 15 pts / 120 seconds at most, only one teammate submits, no reading from notes",
            "cn": "2 人团队,15 分 / 最长 120 秒,团队只需一人提交,不能照稿念"
          }
        },
        {
          "day": {
            "kr": "12/3(목)",
            "en": "Thu Dec 3",
            "cn": "12/3(周四)"
          },
          "time": "09:00",
          "name": "Risk Mitigation Strategies Test Card",
          "note": {
            "kr": "최종 팀, 5점 / 다음에 해 볼 실험 1개",
            "en": "final team, 5 pts / one experiment you would run next",
            "cn": "最终团队,5 分 / 下一步要做的 1 个实验"
          }
        },
        {
          "day": {
            "kr": "12/3(목)",
            "en": "Thu Dec 3",
            "cn": "12/3(周四)"
          },
          "time": "13:25",
          "name": "Investor Pitch",
          "note": {
            "kr": "최종 팀, 20점 / 정확히 4분, 프로토타입 포함, PDF(영상이 있으면 PPT 에 넣어서)",
            "en": "final team, 20 pts / exactly 4 minutes, with a prototype, PDF (PowerPoint with embedded video if you have any)",
            "cn": "最终团队,20 分 / 正好 4 分钟,含原型,PDF(有视频则嵌入 PPT)"
          }
        }
      ],
      "notes": [
        {
          "kr": "**4일 모두 대면 출석 필수**, 지정 좌석 없음. Penn ID, 랜야드, 이름판을 챙기세요 / 아침(12/1–3), 점심, 커피는 캠퍼스에서 제공 / 결석은 어드바이저의 확인(수업 정책 표현)이 있어야 인정돼요",
          "en": "**In-person attendance is required on all four days**; no assigned seats. Bring your Penn ID, lanyard and name tent / breakfast (Dec 1–3), lunch and coffee are provided on campus / absences are excused only with a note from your advisor (as the course policy puts it)",
          "cn": "**4 天都必须现场出席**,不指定座位。请带 Penn ID、挂绳和姓名牌 / 早餐(12/1–3)、午餐和咖啡由校区提供 / 缺课需有 advisor 的说明(课程政策原文)才算请假"
        },
        {
          "kr": "**필수 리딩 없음.** Canvas 의 Fun Readings 는 선택이고, 모듈(Day 1–4)을 한 번 훑어보면 충분해요",
          "en": "**No required readings.** The Fun Readings on Canvas are optional; skimming the modules (Day 1–4) is enough",
          "cn": "**没有必读材料。**Canvas 上的 Fun Readings 为选读,浏览一遍模块(Day 1–4)即可"
        },
        {
          "kr": "**공지는 Canvas 로만** 와요(환영 공지만 메일로도 왔어요). Canvas 알림을 실시간으로 켜 두세요",
          "en": "**Announcements come through Canvas only** (just the welcome note was also emailed). Turn on real-time Canvas notifications",
          "cn": "**通知只通过 Canvas 发布**(只有欢迎通知同时发了邮件)。请打开 Canvas 实时提醒"
        },
        {
          "kr": "**P/F 전환과 DROP 마감: 12/1(화) 09:00 PT.** P/F 로 들으면 전공 인정이 안 되고, ADD 마감(11/27) 뒤의 드랍은 W 로 남아요",
          "en": "**Pass/Fail and DROP deadline: Tue Dec 1, 09:00 PT.** Pass/Fail does not count toward a major, and a drop after the ADD deadline (Nov 27) shows as a W",
          "cn": "**P/F 转换与退课截止:12/1(周二)09:00 PT。**P/F 不计入专业,加课截止(11/27)之后退课会记 W"
        },
        {
          "kr": "마감이 **수업 시작 전(09:00)과 점심 직후(13:25)** 에 몰려 있어요. 전날 저녁에 다음 날 아침 과제를 미리 확인하세요 / **1분만 늦어도 0점**이고, 부분 점수와 보충 과제가 없어요(수업 정책)",
          "en": "Deadlines cluster **before class (09:00) and right after lunch (13:25)**. Check the next morning's assignment the evening before / **even one minute late is a 0**, with no partial credit and no make-up work (course policy)",
          "cn": "截止时间集中在**上课前(09:00)和午饭后(13:25)**。请在前一晚先看第二天早上的作业 / **迟交 1 分钟也是 0 分**,没有部分得分,也不能补交(课程政策)"
        },
        {
          "kr": "**채점**: Canvas 과제 점수를 그대로 더한 100점이에요. 개인 50점(11/30–12/2 오전), 2인 팀 25점(12/2), 최종 팀 25점(12/3). 발표는 동기와 교수가 함께 채점하고, 기말시험은 없어요 / 🟡 정책 문서에 결석하면 세션마다 몇 점을 잃는다고 적혀 있는데, 출석 점수는 Canvas 과제 목록에 따로 보이지 않아요. 자세한 기준은 Canvas ▸ Files ▸ Syllabus and Grading 의 `Detailed Assignment List and Grading Dec 2026.pdf` 를 보세요",
          "en": "**Grading**: a simple sum of the Canvas assignment points, 100 in total. Individual 50 (Nov 30 to the morning of Dec 2), team of two 25 (Dec 2), final team 25 (Dec 3). Pitches are graded by classmates and the professor, and there is no final exam / 🟡 the policy page says a missed session costs a few points, but attendance points do not appear in the Canvas assignment list. For the details see `Detailed Assignment List and Grading Dec 2026.pdf` under Canvas ▸ Files ▸ Syllabus and Grading",
          "cn": "**评分**:Canvas 各项作业分数直接相加,共 100 分。个人 50 分(11/30 至 12/2 上午),2 人团队 25 分(12/2),最终团队 25 分(12/3)。路演由同学和教授共同评分,没有期末考试 / 🟡 政策页写着缺一节课会扣几分,但出勤分没有单独出现在 Canvas 作业列表里。详细标准见 Canvas ▸ Files ▸ Syllabus and Grading 的 `Detailed Assignment List and Grading Dec 2026.pdf`"
        },
        {
          "kr": "**팀 편성은 수업 중에 해요(미리 짜 올 필요 없음).** 처음에는 개인 → 12/1 Opportunity Pitch 뒤 투표로 상위 약 30개 아이디어를 고르고, 그 자리에서 **2인 팀**을 만들어요 → 12/2 Concept Pitch 뒤 평가가 높은 컨셉을 중심으로 **4인 팀**으로 다시 모여요. 내 아이디어가 떨어지면 남은 팀에 합류하고, 팀이 된 뒤에는 어떤 아이디어로 바꿔도 돼요 / Canvas 그룹 틀(Initial Team 27개, Final Team 14개)은 만들어져 있고 11/29 기준 배정은 비어 있어요",
          "en": "**Teams form during class (no need to arrive with one).** You start solo → after the Dec 1 Opportunity Pitch the class votes, about 30 ideas move on, and you pair up into **teams of two** right there → after the Dec 2 Concept Pitch you regroup into **teams of four** around the top-rated concepts. If your idea is cut you join a surviving team, and once you are a team you may switch to any idea / the Canvas group shells exist (27 Initial Teams, 14 Final Teams) and were still empty as of Nov 29",
          "cn": "**分组在课上进行(不用提前组队)。**一开始是个人 → 12/1 Opportunity Pitch 之后全班投票,选出约 30 个点子,当场组成 **2 人团队** → 12/2 Concept Pitch 之后围绕评分高的概念重新组成 **4 人团队**。自己的点子被淘汰就加入留下来的团队,组队后可以换成任何点子 / Canvas 的分组框架已建好(Initial Team 27 个,Final Team 14 个),截至 11/29 尚未分配成员"
        },
        {
          "kr": "**블록위크 뒤 마감은 없어요.** Canvas 의 마지막 마감은 12/3 13:25 Investor Pitch 예요(11/29 확인) / 점수 오류는 게시 뒤 72시간 안에 TA 에게 알리고, 이의 제기는 마지막 수업 1주 뒤에 끝나요",
          "en": "**Nothing is due after block week.** The last deadline on Canvas is the Investor Pitch on Dec 3 at 13:25 (checked Nov 29) / report a grading error to the TA within 72 hours of posting; disputes close one week after the last class",
          "cn": "**Block Week 结束后没有截止事项。**Canvas 上最后一项是 12/3 13:25 的 Investor Pitch(11/29 核对)/ 分数有误请在公布后 72 小时内告知 TA,异议在最后一堂课一周后截止"
        },
        {
          "kr": "**교실 규칙**: 노트북과 휴대폰은 교수가 쓰라고 할 때만 꺼내요. 이름판을 쓰고, 강의실은 휴대폰 신호가 약하니 Wi-Fi 를 미리 연결해 두세요. 수업 첫 몇 분에 출석 확인이 있을 수 있으니 정시에, 발표가 있는 날은 조금 일찍 오세요 / AI 도구는 어떤 용도로든 자유롭게 써도 돼요",
          "en": "**Classroom rules**: laptops and phones stay away unless the professor asks for them. Use your name card, and connect to Wi-Fi in advance because mobile signal in the room is weak. Attention checks can happen in the first few minutes, so be on time, and come a little early on pitch days / AI tools are allowed for any purpose",
          "cn": "**课堂规则**:笔记本和手机只有教授要求时才拿出来。请用名牌;教室手机信号弱,请提前连好 Wi-Fi。开课头几分钟可能点名,请准时到,有路演的日子请早一点到 / AI 工具可以自由使用,不限用途"
        }
      ],
      "links": [
        {
          "label": {
            "kr": "OIDD 6140 Canvas 홈 ↗",
            "en": "OIDD 6140 Canvas home ↗",
            "cn": "OIDD 6140 Canvas 首页 ↗"
          },
          "url": "https://canvas.upenn.edu/courses/1963666"
        }
      ],
      "asOf": {
        "kr": "Canvas 의 과제 14개, 모듈, 공지, 그룹, 파일 목록을 11/29 오전(PT)에 확인했어요. 수업 시간은 학교 일정표(CMQ) 기준이고, 그 뒤 바뀐 것은 Canvas 가 우선이에요",
        "en": "Checked against Canvas (all 14 assignments, modules, announcements, groups and the file list) on the morning of Nov 29 PT. Class hours follow the school schedule (CMQ); if anything has changed since, Canvas wins",
        "cn": "已于 11/29 上午(PT)核对 Canvas 的 14 项作业、模块、通知、分组和文件列表。上课时间以学校日程表(CMQ)为准,此后如有变动以 Canvas 为准"
      }
    }
  ],
  "schedule": {
    "notes": {
      "kr": "🕒 출처: 학교 시간표 `52SF Weekend Schedule_04Dec26-05Dec26_v2.pdf`(Canvas Cohort Communication ▸ Files ▸ Weekend Schedules, 11/24 게시). 바뀌면 학교 시간표가 기준이에요 / 📍 금요일은 두 섹션이 종일 함께(Room 660, FNCE 기말만 성 기준 강의실), 토요일만 섹션별이고 게스트 세션(12:00–1:20, Room 660)은 함께 / 🏦 Fed Challenge 는 각 섹션의 FNCE 세션 안에서 진행하고 팀별 시각은 FNCE Canvas 홈의 배정표로 확인하세요. 다른 섹션 세션에 배정된 팀은 그 세션에서 발표하고 그날 MKTG 도 그 섹션과 함께 들어요 / 🏨 Hyatt Regency SF (5 Embarcadero Ctr), 스터디룸 Board Rooms A, B, C 금 17:00–23:00, Wharton Pub 금 20:30–23:30(Hyatt Eclipse Bar)",
      "en": "🕒 Source: the school schedule `52SF Weekend Schedule_04Dec26-05Dec26_v2.pdf` (Canvas Cohort Communication ▸ Files ▸ Weekend Schedules, posted Nov 24). If it changes, the school schedule wins / 📍 Friday both sections are together all day (Room 660; only the FNCE final splits rooms by last name); Saturday is by section, with the guest session (12:00–1:20, Room 660) together / 🏦 Fed Challenge runs inside each section's FNCE session; check your team's time in the table on the FNCE Canvas home page. A team placed in the other section's session presents there and takes that day's MKTG with that section / 🏨 Hyatt Regency SF (5 Embarcadero Ctr); study rooms Board Rooms A, B, C Fri 5:00–11:00 PM; Wharton Pub Fri 8:30–11:30 PM (Hyatt Eclipse Bar)",
      "cn": "🕒 来源:学校课表 `52SF Weekend Schedule_04Dec26-05Dec26_v2.pdf`(Canvas Cohort Communication ▸ Files ▸ Weekend Schedules,11/24 发布)。如有变动,以学校课表为准 / 📍 周五两个班全天一起上课(Room 660,只有 FNCE 期末按姓氏分教室),周六按班分开,嘉宾场(12:00–1:20,Room 660)合班 / 🏦 Fed Challenge 在各班的 FNCE 时段内进行,各组时间请看 FNCE Canvas 首页的安排表。被排到另一个班场次的小组在该场次展示,当天的 MKTG 也跟那个班一起上 / 🏨 Hyatt Regency SF(5 Embarcadero Ctr),自习室 Board Rooms A、B、C 周五 17:00–23:00,Wharton Pub 周五 20:30–23:30(Hyatt Eclipse Bar)"
    },
    "weekends": [
      {
        "start": "2026-12-04",
        "end": "2026-12-05",
        "label": {
          "kr": "12월 4일(금)–5일(토), SFO, 2일 주말",
          "en": "Fri Dec 4 – Sat Dec 5, SFO, 2-day weekend",
          "cn": "12 月 4 日(周五)–5 日(周六),SFO,两天周末"
        },
        "days": [
          {
            "label": {
              "kr": "금 12/4",
              "en": "Fri Dec 4",
              "cn": "周五 12/4"
            },
            "rows": [
              {
                "time": {
                  "kr": "8:30–9:30",
                  "en": "8:30–9:30",
                  "cn": "8:30–9:30"
                },
                "both": {
                  "kr": "조식, Dining Room",
                  "en": "Breakfast, Dining Room",
                  "cn": "早餐,Dining Room"
                }
              },
              {
                "time": {
                  "kr": "9:30–11:30",
                  "en": "9:30–11:30",
                  "cn": "9:30–11:30"
                },
                "both": {
                  "kr": "FNCE 6130 기말고사, Landry / 강의실은 성(last name) 기준: A–N Room 660, P–S Room 612, T–Z Room 615",
                  "en": "FNCE 6130 final exam, Landry / rooms by last name: A–N Room 660, P–S Room 612, T–Z Room 615",
                  "cn": "FNCE 6130 期末考试,Landry / 按姓氏分教室:A–N Room 660,P–S Room 612,T–Z Room 615",
                  "read": {
                    "kr": "Canvas + LockDown, 노트북 필수, 손글씨 단면 노트 1장, 기본 계산기, 휴대폰 금지 / 🟡 시간표에는 O 가 없어요(중간고사 때는 교수 공지로 O–S 가 Room 612), 성이 O 로 시작하면 교수 공지를 확인하세요",
                    "en": "Canvas + LockDown, laptop required, one single-sided handwritten sheet, basic calculator, no phones / 🟡 the schedule lists no room for O (for the midterm the professor's note put O–S in Room 612); if your last name starts with O, check the professor's announcement",
                    "cn": "Canvas + LockDown,须带笔记本电脑,单面手写笔记一张,基本计算器,禁止手机 / 🟡 课表未列出 O(期中时教授通知 O–S 在 Room 612),姓氏以 O 开头请留意教授通知"
                  }
                }
              },
              {
                "time": {
                  "kr": "11:30–1:00",
                  "en": "11:30–1:00",
                  "cn": "11:30–1:00"
                },
                "both": {
                  "kr": "중식",
                  "en": "Lunch",
                  "cn": "午餐"
                }
              },
              {
                "time": {
                  "kr": "12:00–12:45",
                  "en": "12:00–12:45",
                  "cn": "12:00–12:45"
                },
                "both": {
                  "kr": "FNCE 6130 게스트 스피커 Nicolas Bossut(Chevron VP), Room 660, 두 섹션 함께",
                  "en": "FNCE 6130 guest speaker Nicolas Bossut (VP, Chevron), Room 660, both sections",
                  "cn": "FNCE 6130 嘉宾 Nicolas Bossut(Chevron 副总裁),Room 660,两个班一起",
                  "read": {
                    "kr": "\"After the Final, Before the Fed\", 12:00 까지 착석",
                    "en": "\"After the Final, Before the Fed\"; be seated by 12:00",
                    "cn": "\"After the Final, Before the Fed\",12:00 前入座"
                  }
                }
              },
              {
                "time": {
                  "kr": "1:00–4:00",
                  "en": "1:00–4:00",
                  "cn": "1:00–4:00"
                },
                "both": {
                  "kr": "STAT 6130 Class 9, Waterman, Room 660, 두 섹션 함께",
                  "en": "STAT 6130 Class 9, Waterman, Room 660, both sections",
                  "cn": "STAT 6130 Class 9,Waterman,Room 660,两个班一起",
                  "read": {
                    "kr": "BAUR 6, 7장, Quiz 5 는 전날(12/3) 23:59 마감",
                    "en": "BAUR ch. 6 and 7; Quiz 5 is due the night before (Dec 3, 11:59 PM)",
                    "cn": "BAUR 第 6、7 章,Quiz 5 前一天(12/3)23:59 截止"
                  }
                }
              },
              {
                "time": {
                  "kr": "4:15–7:15",
                  "en": "4:15–7:15",
                  "cn": "4:15–7:15"
                },
                "both": {
                  "kr": "MKTG 6110 Session 5 Go-to-Market 과 Pivot or Perish 시뮬레이션 온보딩, Session 6 가격, Sharif, Room 660, 두 섹션 함께",
                  "en": "MKTG 6110 Session 5 Go-to-Market and Pivot or Perish simulation onboarding, Session 6 Pricing, Sharif, Room 660, both sections",
                  "cn": "MKTG 6110 Session 5 Go-to-Market 与 Pivot or Perish 模拟入门,Session 6 定价,Sharif,Room 660,两个班一起",
                  "read": {
                    "kr": "S6 읽기 없음, 📵 노트북과 휴대폰 금지",
                    "en": "No reading for S6, 📵 no laptops or phones",
                    "cn": "S6 无阅读,📵 禁用笔记本电脑和手机"
                  }
                }
              },
              {
                "time": {
                  "kr": "MKTG 후 저녁",
                  "en": "Evening, after MKTG",
                  "cn": "MKTG 课后晚上"
                },
                "both": {
                  "kr": "오프캠퍼스 디너 #2 (Greenphire 크레딧)",
                  "en": "Off-campus dinner #2 (Greenphire credit)",
                  "cn": "校外晚餐 #2(Greenphire 额度)"
                }
              }
            ]
          },
          {
            "label": {
              "kr": "토 12/5",
              "en": "Sat Dec 5",
              "cn": "周六 12/5"
            },
            "rows": [
              {
                "time": {
                  "kr": "8:00–9:00",
                  "en": "8:00–9:00",
                  "cn": "8:00–9:00"
                },
                "both": {
                  "kr": "조식",
                  "en": "Breakfast",
                  "cn": "早餐"
                }
              },
              {
                "time": {
                  "kr": "9:00–11:30",
                  "en": "9:00–11:30",
                  "cn": "9:00–11:30"
                },
                "s1": {
                  "kr": "FNCE 6130 Fed Challenge 발표(오전 세션 9:00–11:15), Landry, Room 615",
                  "en": "FNCE 6130 Fed Challenge presentations (morning session, 9:00–11:15), Landry, Room 615",
                  "cn": "FNCE 6130 Fed Challenge 展示(上午场 9:00–11:15),Landry,Room 615",
                  "read": {
                    "kr": "슬라이드는 9:00 AM 전 Canvas 업로드, 팀별 시각은 FNCE Canvas 홈의 배정표",
                    "en": "Slides uploaded to Canvas before 9:00 AM; team times are in the table on the FNCE Canvas home page",
                    "cn": "幻灯片须在上午 9:00 前上传 Canvas,各组时间见 FNCE Canvas 首页的安排表"
                  }
                },
                "s2": {
                  "kr": "MKTG 6110 Session 7 Mountain Man Brewing 케이스, Sharif, Room 612 (10:00–11:30)",
                  "en": "MKTG 6110 Session 7 Mountain Man Brewing case, Sharif, Room 612 (10:00–11:30)",
                  "cn": "MKTG 6110 Session 7 Mountain Man Brewing 案例,Sharif,Room 612(10:00–11:30)",
                  "read": {
                    "kr": "팀마다 질문 1개, 📵 노트북과 휴대폰 금지",
                    "en": "One question per team, 📵 no laptops or phones",
                    "cn": "每组一个问题,📵 禁用笔记本电脑和手机"
                  }
                }
              },
              {
                "time": {
                  "kr": "11:30–12:00",
                  "en": "11:30–12:00",
                  "cn": "11:30–12:00"
                },
                "both": {
                  "kr": "중식",
                  "en": "Lunch",
                  "cn": "午餐"
                }
              },
              {
                "time": {
                  "kr": "12:00–1:20",
                  "en": "12:00–1:20",
                  "cn": "12:00–1:20"
                },
                "both": {
                  "kr": "MKTG 6110 Session 8 게스트 스피커 Advait Shinde(GoGuardian 공동창업자), Room 660, 두 섹션 함께",
                  "en": "MKTG 6110 Session 8 guest speaker Advait Shinde (GoGuardian co-founder), Room 660, both sections",
                  "cn": "MKTG 6110 Session 8 嘉宾 Advait Shinde(GoGuardian 联合创始人),Room 660,两个班一起"
                }
              },
              {
                "time": {
                  "kr": "1:30–4:00",
                  "en": "1:30–4:00",
                  "cn": "1:30–4:00"
                },
                "s1": {
                  "kr": "MKTG 6110 Session 7 Mountain Man Brewing 케이스, Sharif, Room 612 (1:30–3:00)",
                  "en": "MKTG 6110 Session 7 Mountain Man Brewing case, Sharif, Room 612 (1:30–3:00)",
                  "cn": "MKTG 6110 Session 7 Mountain Man Brewing 案例,Sharif,Room 612(1:30–3:00)",
                  "read": {
                    "kr": "팀마다 질문 1개, 📵 노트북과 휴대폰 금지",
                    "en": "One question per team, 📵 no laptops or phones",
                    "cn": "每组一个问题,📵 禁用笔记本电脑和手机"
                  }
                },
                "s2": {
                  "kr": "FNCE 6130 Fed Challenge 발표(오후 세션, 배정표상 1:30–3:15), Landry, Room 615",
                  "en": "FNCE 6130 Fed Challenge presentations (afternoon session, 1:30–3:15 per the assignment table), Landry, Room 615",
                  "cn": "FNCE 6130 Fed Challenge 展示(下午场,安排表为 1:30–3:15),Landry,Room 615",
                  "read": {
                    "kr": "시간표 칸은 1:30–4:00, 팀별 시각은 FNCE Canvas 홈의 배정표",
                    "en": "The schedule block runs 1:30–4:00; team times are in the table on the FNCE Canvas home page",
                    "cn": "课表时段为 1:30–4:00,各组时间见 FNCE Canvas 首页的安排表"
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  },
  "canvasSoon": {
    "text": {
      "kr": "📚 **가을 과목 Canvas**: FNCE 6130, STAT 6130, MKTG 6110(섹션별 사이트), LGST 6120 은 종강. 12/4–5 주말 전에는 Cohort Communication 의 주말 시간표(v2), FNCE 홈의 Fed Challenge 배정표와 Files 의 Final Practice, STAT 의 Quiz 5(12/3 마감), MKTG Files 의 Mountain Man Questions 와 Student Guide to Pivot or Perish 를 보세요.",
      "en": "📚 **Fall course sites on Canvas**: FNCE 6130, STAT 6130, MKTG 6110 (one site per section); LGST 6120 is complete. Before the Dec 4–5 weekend, check the weekend schedule (v2) in Cohort Communication, the Fed Challenge table on the FNCE home page and the Final Practice in FNCE Files, STAT Quiz 5 (due Dec 3), and the Mountain Man Questions and Student Guide to Pivot or Perish in MKTG Files.",
      "cn": "📚 **秋季课程 Canvas**:FNCE 6130、STAT 6130、MKTG 6110(每班一个页面),LGST 6120 已结课。12/4–5 周末前,请看 Cohort Communication 的周末课表(v2)、FNCE 首页的 Fed Challenge 安排表和 Files 里的 Final Practice、STAT 的 Quiz 5(12/3 截止),以及 MKTG Files 的 Mountain Man Questions 和 Student Guide to Pivot or Perish。"
    }
  },
  "canvasMap": [
    {
      "subject": "LGST 6120 ✅",
      "where": {
        "kr": "⚠️ **세 곳으로 갈립니다** — ① 리딩 = **Course Materials @ Penn Libraries** ② 리딩 = **Study.Net Materials** ③ 연습문제 핸드아웃 = **Files** · 실라버스는 **Syllabus 탭**에 docx 링크로 / 🗂 Class 4–6 슬라이드 PDF 3개(Files)",
        "en": "⚠️ **Three places** — ① readings in **Course Materials @ Penn Libraries** ② readings in **Study.Net Materials** ③ exercise handouts in **Files** · the syllabus is a docx linked from the **Syllabus tab** / 🗂 three slide PDFs for Classes 4–6 (Files)",
        "cn": "⚠️ **分三处** — ① 阅读在 **Course Materials @ Penn Libraries** ② 阅读在 **Study.Net Materials** ③ 练习讲义在 **Files** · 大纲为 **Syllabus 标签**中的 docx 链接 / 🗂 第 4–6 课幻灯片 PDF 3 份(Files)"
      },
      "submit": {
        "kr": "제출할 것 없음(종강)",
        "en": "Nothing to submit (course complete)",
        "cn": "无需提交(已结课)"
      },
      "watch": {
        "kr": "✅ 종강, 모든 평가 끝남(최종 페이퍼 11/3 마감 지남)",
        "en": "✅ Course complete, all assessments done (the Nov 3 final paper deadline has passed)",
        "cn": "✅ 已结课,所有评分项目均已完成(11/3 期末论文截止已过)"
      }
    },
    {
      "subject": "STAT 6130 ✅",
      "where": {
        "kr": "**Files**: 실라버스(`Syllabus_West_2026.v1.pdf`), **기출 세트**(Exam 1, 2, 3 문제, 정답, 분포, example exam 과 정답) / 최근 파일: **`prediction_file_template_inst_2.xlsx`(HW4 제출 템플릿 새 판, 11/24)**, **`Distribution of HW 3.png`(11/22)**, 퀴즈 3, 4 분포(11/7), `Distribution of Mid Term.png`(10/23), `Statistics 6130 Assignment 2 Solutions.pdf`, `Distribution of HW 2.png`(10/26)",
        "en": "**Files**: the syllabus (`Syllabus_West_2026.v1.pdf`) and a **full past-exam set** (Exams 1, 2, 3 with solutions and distributions, plus an example exam with solutions) / recent files: **`prediction_file_template_inst_2.xlsx` (new version of the HW4 submission template, Nov 24)**, **`Distribution of HW 3.png` (Nov 22)**, Quiz 3 and 4 distributions (Nov 7), `Distribution of Mid Term.png` (Oct 23), `Statistics 6130 Assignment 2 Solutions.pdf`, `Distribution of HW 2.png` (Oct 26)",
        "cn": "**Files**:课程大纲(`Syllabus_West_2026.v1.pdf`)、**历年试题全套**(Exam 1、2、3 题目、答案、分布,以及 example exam 与答案)/ 近期文件:**`prediction_file_template_inst_2.xlsx`(HW4 提交模板新版,11/24)**、**`Distribution of HW 3.png`(11/22)**、测验 3、4 分数分布(11/7)、`Distribution of Mid Term.png`(10/23)、`Statistics 6130 Assignment 2 Solutions.pdf`、`Distribution of HW 2.png`(10/26)"
      },
      "submit": {
        "kr": "**Assignments 탭** — HW 는 팀당 PDF 1개(한 명 업로드) · 퀴즈는 **Quizzes 탭**(3회 시도, 생성 AI 금지)",
        "en": "**Assignments tab** — one PDF per team for homework (one uploader) · quizzes in the **Quizzes tab** (three attempts, no generative AI)",
        "cn": "**Assignments 标签** — 作业每组一份 PDF(一人上传)· 测验在 **Quizzes 标签**(3次机会,禁生成式 AI)"
      },
      "watch": {
        "kr": "⚠️ **모든 메일 제목에 \"WEMBA WEST\"** · TA Albert 가 채점 · **Files 의 `BBS_All_Assignments.pdf` + `Homework guidelines` + datasets 폴더**가 HW 세트 · 수업 녹화·JMP 튜토리얼 영상·Lecture Recall 챗봇도 Canvas 에",
        "en": "⚠️ **\"WEMBA WEST\" in every email subject** · TA Albert grades · the homework set is **`BBS_All_Assignments.pdf`, the `Homework guidelines` and the datasets folder in Files** · class recordings, the JMP tutorial video and the Lecture Recall chatbot are on Canvas too",
        "cn": "⚠️ **所有邮件主题含 \"WEMBA WEST\"** · 助教 Albert 批改 · 作业套件为 **Files 中的 `BBS_All_Assignments.pdf` + `Homework guidelines` + datasets 文件夹** · 课堂录像、JMP 教程视频与 Lecture Recall 机器人也在 Canvas"
      }
    },
    {
      "subject": "FNCE 6130 ✅",
      "where": {
        "kr": "**Files**: 강의 슬라이드(L8부터 Quarto HTML 도), 실라버스 확정본(9/12), **Final Practice 와 답안(11/7)**, **Q3 문제와 답안(11/9)**, Q1, Q2 문제와 AK, `Midterm Practice` 와 AK, 중간 문제와 AK, `Jones5_answers.pdf`, Fed Challenge 지침과 채점표 PDF / **Class Recordings 탭**: 수업 녹화(11/9 공지) / **홈**: Fed Challenge 팀별 발표 세션 배정표 / Assignments ▸ **Fed Challenge Presentation Upload**(12/5 9 AM 전)",
        "en": "**Files**: lecture slides (Quarto HTML too from L8), final syllabus (Sep 12), **Final Practice and answers (Nov 7)**, **Q3 questions and answers (Nov 9)**, Q1 and Q2 with AKs, `Midterm Practice` and AK, the midterm and AK, `Jones5_answers.pdf`, Fed Challenge guidelines and grade sheet PDFs / **Class Recordings tab**: lecture recordings (announced Nov 9) / **Home page**: Fed Challenge session assignments by team / Assignments ▸ **Fed Challenge Presentation Upload** (before Dec 5, 9 AM)",
        "cn": "**Files**:课程幻灯片(L8 起也有 Quarto HTML)、大纲确定版(9/12)、**Final Practice 与答案(11/7)**、**Q3 题目与答案(11/9)**、Q1、Q2 题目与 AK、`Midterm Practice` 与 AK、期中试题与 AK、`Jones5_answers.pdf`、Fed Challenge 指南与评分表 PDF / **Class Recordings 栏**:课堂录像(11/9 公告)/ **首页**:Fed Challenge 各组场次安排 / Assignments ▸ **Fed Challenge Presentation Upload**(12/5 上午 9 点前)"
      },
      "submit": {
        "kr": "퀴즈 = **Quizzes 탭**(3회 시도 · 최고점 · AI·팀 협업 OK) · 시험 = 교실에서 Canvas + LockDown Browser",
        "en": "Quizzes in the **Quizzes tab** (three attempts, highest counts, AI and teamwork OK) · exams in class on Canvas with the LockDown Browser",
        "cn": "测验在 **Quizzes 标签**(3次取最高,允许 AI 与协作)· 考试在教室用 Canvas + LockDown Browser"
      },
      "watch": {
        "kr": "💬 질문은 이메일 말고 **Discussion Board** / TA Zoom 오피스아워 **월 18:00 Maimon, 화 20:00 Gupta (PT)** / Quiz #4 11/29(일) 23:59, 기말 12/4(금) 9:30 AM, 게스트 12/4 12:00 Room 660, Fed Challenge 12/5(토) Room 615",
        "en": "💬 Ask questions on the **Discussion Board**, not by email / TA Zoom office hours **Mon 6:00 PM Maimon, Tue 8:00 PM Gupta (PT)** / Quiz #4 Sun Nov 29, 11:59 PM; final Fri Dec 4, 9:30 AM; guest speaker Dec 4, 12:00, Room 660; Fed Challenge Sat Dec 5, Room 615",
        "cn": "💬 提问请用 **Discussion Board**,不要发邮件 / TA Zoom 答疑 **周一 18:00 Maimon、周二 20:00 Gupta(PT)** / Quiz #4 11/29(周日)23:59、期末 12/4(周五)上午 9:30、嘉宾 12/4 12:00 Room 660、Fed Challenge 12/5(周六)Room 615"
      }
    },
    {
      "subject": "MKTG 6110 ✅",
      "where": {
        "kr": "**Files**: 실라버스 `2026 MKTG 6110 Syllabus_Sharif.pdf`, **Post Lecture Slides S1&2, S3&4(11/9)**, Marketing Math Slides, Analytic foundations, Mini Cases, 연습 케이스(pptx 2종), Mountain Man Questions, **새 파일(11/17–18): `Student Guide to Pivot or Perish_Updated.pdf`, `Simulation Write up .docx`, `Case Preparation Materials.pptx`** / 케이스 본문은 **Study.Net** / **Assignments** 에 세션별 주제와 준비 안내",
        "en": "**Files**: syllabus `2026 MKTG 6110 Syllabus_Sharif.pdf`, **Post Lecture Slides for S1&2 and S3&4 (Nov 9)**, Marketing Math Slides, Analytic foundations, Mini Cases, practice cases (two pptx files), Mountain Man Questions, **new files (Nov 17–18): `Student Guide to Pivot or Perish_Updated.pdf`, `Simulation Write up .docx`, `Case Preparation Materials.pptx`** / case texts on **Study.Net** / **Assignments** has each session's topic and prep notes",
        "cn": "**Files**:大纲 `2026 MKTG 6110 Syllabus_Sharif.pdf`、**S1&2、S3&4 的 Post Lecture Slides(11/9)**、Marketing Math Slides、Analytic foundations、Mini Cases、练习案例(2 个 pptx)、Mountain Man Questions、**新文件(11/17–18):`Student Guide to Pivot or Perish_Updated.pdf`、`Simulation Write up .docx`、`Case Preparation Materials.pptx`** / 案例正文在 **Study.Net** / **Assignments** 有各节主题与准备说明"
      },
      "submit": {
        "kr": "**Assignments**: Simulation Debrief(팀 보고서, 12/17), 기말(12/19, Respondus), Practice Quiz(12/12) / 케이스 참여 점수는 수업 중 평가(제출물 없음)",
        "en": "**Assignments**: Simulation Debrief (team write-up, Dec 17), the final (Dec 19, Respondus), Practice Quiz (Dec 12) / case participation is graded live in class, with nothing to upload",
        "cn": "**Assignments**:Simulation Debrief(小组报告,12/17)、期末(12/19,Respondus)、Practice Quiz(12/12)/ 案例参与在课堂上评分,无需上传"
      },
      "watch": {
        "kr": "📵 수업 중 기기 금지라 **슬라이드는 인쇄**해 가세요 / Canvas 가 섹션별이라 내 섹션 사이트의 날짜를 보세요 / 다음 수업 12/4(금) 4:15–7:15 PM S5–S6 Room 660, 12/5(토) S7 는 섹션별 Room 612, S8 게스트 12:00–1:20 PM Room 660",
        "en": "📵 No devices in class, so **print the slides** / Canvas is per section, so check the dates on your section's site / next classes: Fri Dec 4, 4:15–7:15 PM, S5–S6 in Room 660; Sat Dec 5, S7 by section in Room 612 and the S8 guest 12:00–1:20 PM in Room 660",
        "cn": "📵 课上禁用设备,**幻灯片请打印**带去 / Canvas 按班分开,请看本班页面的日期 / 下次课:12/4(周五)下午 4:15–7:15 S5–S6 Room 660;12/5(周六)S7 按班在 Room 612,S8 嘉宾 12:00–1:20 Room 660"
      }
    },
    {
      "subject": "Cohort Communication",
      "where": {
        "kr": "**Files ▸ Weekend Schedules ▸ Term 2** 에 주말 일정표 PDF(최신: 12/4–5 판 `52SF Weekend Schedule_04Dec26-05Dec26_v2.pdf`, 11/24), **Files ▸ Course Materials ▸ Term 5** 에 Add/Drop 안내와 Booklist / 최근 파일: **12/4–5 주말 시간표 v2(11/24)**, **블록위크 달력 `Cal_51_All_BW_V19_11202026.pdf`(11/24)**, **Excel for Finance 웨비나 녹화와 연습 파일(11/13)**, **12월 블록위크 과목별 CMQ(11/11)**, **Section Assignments 갱신본(11/11)**, `Modular Courses Spring27 Student Booklist.pdf`(10/30, 봄 블록위크), 2027 봄 블록위크 실라버스(Classes - Block Week ▸ Term 3 - Spring 2027 ▸ Syllabi), `Cal_52_SF_T2_V4`(Term 2 캘린더)",
        "en": "**Files ▸ Weekend Schedules ▸ Term 2** has the weekend schedule PDFs (latest: the Dec 4–5 one, `52SF Weekend Schedule_04Dec26-05Dec26_v2.pdf`, Nov 24); **Files ▸ Course Materials ▸ Term 5** has the Add/Drop instructions and booklists / recent files: **Dec 4–5 weekend schedule v2 (Nov 24)**, **block week calendar `Cal_51_All_BW_V19_11202026.pdf` (Nov 24)**, **Excel for Finance webinar recording and practice files (Nov 13)**, **December block week CMQs by course (Nov 11)**, **updated Section Assignments (Nov 11)**, `Modular Courses Spring27 Student Booklist.pdf` (Oct 30, spring block week), Spring 2027 block week syllabi (Classes - Block Week ▸ Term 3 - Spring 2027 ▸ Syllabi), `Cal_52_SF_T2_V4` (Term 2 calendar)",
        "cn": "**Files ▸ Weekend Schedules ▸ Term 2** 有周末课表 PDF(最新:12/4–5 版 `52SF Weekend Schedule_04Dec26-05Dec26_v2.pdf`,11/24),**Files ▸ Course Materials ▸ Term 5** 有 Add/Drop 说明与书单 / 近期文件:**12/4–5 周末课表 v2(11/24)**、**Block Week 日历 `Cal_51_All_BW_V19_11202026.pdf`(11/24)**、**Excel for Finance 网络研讨会录像与练习文件(11/13)**、**12 月 Block Week 各课程 CMQ(11/11)**、**Section Assignments 更新版(11/11)**、`Modular Courses Spring27 Student Booklist.pdf`(10/30,春季 Block Week)、2027 春季 Block Week 大纲(Classes - Block Week ▸ Term 3 - Spring 2027 ▸ Syllabi)、`Cal_52_SF_T2_V4`(Term 2 日历)"
      },
      "submit": {
        "kr": "제출물 없음 (공지 전용)",
        "en": "Nothing to submit — announcements only",
        "cn": "无需提交(仅公告)"
      },
      "watch": {
        "kr": "🔔 **가장 잘 놓치는 채널입니다.** 등록 마감, 특강, 워크숍, 비자 공지가 전부 여기로 옵니다 / ⚠️ 가을 자료가 **'Term 5'** 로 표기돼 있는데 우리 Term 2 와 같은 것입니다 / 최근 공지: **5월 블록위크 신청 재오픈(11/25, 마감 12/2 수 12:00 PT)**, **12/4–5 시간표와 프린터 안내(11/24, 대형 프린터는 12/12 까지)**, **봄 블록위크 Add/Drop 은 Course Match 에서(11/20)**, 5월 블록위크 과목 변경(11/19), 12월 블록위크 CMQ 게시(11/11), 봄 글로벌 프로그램 결과 발표(11/10, 대기자는 순차 이동 중), 겨울 프로그램은 rolling admissions 라 학교 프로그램 페이지에서 확인, Executive Perspectives 동문 대담(남은 회차 12/3, 12/18)",
        "en": "🔔 **The channel people miss most.** Registration deadlines, talks, workshops and visa notices all come here / ⚠️ fall materials are labeled **'Term 5'**, which is our Term 2 / recent announcements: **May block week registration reopened (Nov 25; due Wed Dec 2, 12:00 noon PT)**, **Dec 4–5 schedule and printing update (Nov 24; large printers only through Dec 12)**, **spring block week Add/Drop runs in Course Match (Nov 20)**, change to the May block week courses (Nov 19), December block week CMQs posted (Nov 11), spring global program results released (Nov 10; waitlists are moving), winter programs use rolling admissions, so check the school's program page, Executive Perspectives alumni talks (remaining: Dec 3, Dec 18)",
        "cn": "🔔 **最容易错过的频道。** 选课截止、讲座、工作坊、签证通知都在这里 / ⚠️ 秋季资料标为 **'Term 5'**,就是我们的 Term 2 / 近期公告:**5 月 Block Week 报名重新开放(11/25,12/2 周三 12:00 PT 截止)**、**12/4–5 课表与打印机通知(11/24,大型打印机只能用到 12/12)**、**春季 Block Week 加退课在 Course Match 进行(11/20)**、5 月 Block Week 课程变动(11/19)、12 月 Block Week CMQ 已发布(11/11)、春季全球项目结果已公布(11/10,候补名单正在递补)、冬季项目为滚动录取,请查看学校项目页面、Executive Perspectives 校友对谈(剩余 12/3、12/18)"
      }
    },
    {
      "subject": {
        "kr": "Course Match (등록·섹션)",
        "en": "Course Match (enrollment & sections)",
        "cn": "Course Match(选课·分班)"
      },
      "where": {
        "kr": "`apps.wharton.upenn.edu/coursematch` ▸ **Drop / Add** — 실제 수강 목록, 과목별 ADD·DROP·P/F 마감, **대기 순번**이 전부 여기",
        "en": "`apps.wharton.upenn.edu/coursematch` ▸ **Drop / Add** — actual enrollment, per-course ADD/DROP/PF deadlines and **your waitlist position**",
        "cn": "`apps.wharton.upenn.edu/coursematch` ▸ **Drop / Add** — 实际选课、各课 ADD/DROP/PF 截止与**候补顺位**"
      },
      "submit": {
        "kr": "섹션 확인은 **Wharton Reports ▸ My Class Lists** — 과목 코드 끝자리가 섹션 번호",
        "en": "Section check: **Wharton Reports ▸ My Class Lists** — last digit of the course code",
        "cn": "分班查询:**Wharton Reports ▸ My Class Lists** — 课程代码末位"
      },
      "watch": {
        "kr": "⭐ 각 과목 설명줄에 **ADD·DROP·P/F 마감이 개별로** 적혀 있습니다. 시스템 종료일(12/19)과 헷갈리지 마세요",
        "en": "⭐ Each course line carries **its own ADD, DROP and P/F dates**. Do not confuse them with the system close date of Dec 19",
        "cn": "⭐ 每门课的说明行标注**各自的 ADD·DROP·P/F 截止**,勿与系统关闭日(12/19)混淆"
      }
    }
  ],
  "coreMap": {
    "termNow": 2,
    "termTotal": 6,
    "href": {
      "kr": "core-map.html",
      "en": "core-map-en.html",
      "cn": "core-map-cn.html"
    },
    "label": {
      "kr": "WEMBA52 Journey",
      "en": "WEMBA52 Journey",
      "cn": "WEMBA52 Journey"
    },
    "termLabel": {
      "kr": "Term 2 / 6",
      "en": "Term 2 / 6",
      "cn": "Term 2 / 6"
    }
  },
  "social": {
    "url": "https://wemba52sfsocial.netlify.app/",
    "embedUrl": "https://wemba52sfsocial.netlify.app/#dinners",
    "embed": false,
    "desc": {
      "kr": "금요일 디너는 동네·Afters 를 함께 정하고 그룹(최대 8명)별로 식당을 골라요. 그룹에 참여하거나 직접 만들 수 있고, 팀 캡틴이 예약을 맡습니다. (목요일 도착·토요일 수업 후 모임도)",
      "en": "For Friday dinner, pick a shared neighborhood/Afters, then each group (max 8) chooses its restaurant. Join a group or start your own; a team captain books it. (Thursday arrivals & Saturday after-class too.)",
      "cn": "周五聚餐先共同选定街区·Afters,各组(最多8人)自选餐厅。可加入或自建小组,由队长负责预订。(也有周四抵达与周六课后活动。)"
    },
    "cta": {
      "kr": "디너 약속 정하러 가기",
      "en": "Open the dinner planner",
      "cn": "去安排聚餐"
    }
  }
};
