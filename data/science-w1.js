/* 초등 매일 학습장 — 과학 팩 (1월 1주차 · 5학년 복습, DAY1~5, 75문항)
 * 공개용 학생 문제 데이터: 답안·풀이·채점 정보는 들어 있지 않습니다.
 *
 * 새 과목/주차 팩을 추가할 때는 window.STUDY_PACKS['<subject>/<week>'] 에 같은 형식으로 등록하세요. */
window.STUDY_PACKS = window.STUDY_PACKS || {};
window.STUDY_PACKS['science/w1'] = [
  {
    "n": 1,
    "title": "온도와 열",
    "unit_tag": "5학년 과학 복습 · 온도와 열",
    "tip": "온도계 눈금을 읽고, 열이 이동하는 세 가지 방법을 기억해요!",
    "color": "#E0582F",
    "blurb": "온도 재기, 열의 이동(전도·대류·복사), 단열, 온도 평형",
    "qs": [
      {
        "no": 1,
        "blocks": [
          {
            "kind": "p",
            "text": "온도를 정확하게 측정하는 기구는?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "저울"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "초시계"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "온도계"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "자"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 2,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 열이 이동하는 방법이 아닌 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "대류"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "복사"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "용해"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "전도"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 3,
        "blocks": [
          {
            "kind": "p",
            "text": "냄비의 손잡이를 플라스틱으로 만드는 까닭은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "플라스틱은 열을 잘 전달하기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "무거워서이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "플라스틱은 열이 잘 이동하지 않기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "값이 비싸서이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 4,
        "blocks": [
          {
            "kind": "p",
            "text": "온도가 높은 물체와 낮은 물체가 접촉했을 때 열이 이동하는 방향은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "낮은 물체에서 높은 물체로"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "열은 이동하지 않는다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "양쪽에서 동시에 나온다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "온도가 높은 물체에서 낮은 물체로"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 5,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 온도계의 눈금을 읽은 값으로 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 230\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"온도계 눈금\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"222\" rx=\"14\" fill=\"#F7F9FB\"/><line x1=\"212\" y1=\"176\" x2=\"230\" y2=\"176\" stroke=\"#6B6357\" stroke-width=\"1.6\"/><text x=\"204\" y=\"180\" text-anchor=\"end\" font-size=\"12\" fill=\"#22201C\">20</text><line x1=\"225\" y1=\"172\" x2=\"230\" y2=\"172\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"168\" x2=\"230\" y2=\"168\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"164\" x2=\"230\" y2=\"164\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"160\" x2=\"230\" y2=\"160\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"220\" y1=\"156\" x2=\"230\" y2=\"156\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"152\" x2=\"230\" y2=\"152\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"148\" x2=\"230\" y2=\"148\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"144\" x2=\"230\" y2=\"144\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"140\" x2=\"230\" y2=\"140\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"212\" y1=\"136\" x2=\"230\" y2=\"136\" stroke=\"#6B6357\" stroke-width=\"1.6\"/><text x=\"204\" y=\"140\" text-anchor=\"end\" font-size=\"12\" fill=\"#22201C\">30</text><line x1=\"225\" y1=\"132\" x2=\"230\" y2=\"132\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"128\" x2=\"230\" y2=\"128\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"124\" x2=\"230\" y2=\"124\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"120\" x2=\"230\" y2=\"120\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"220\" y1=\"116\" x2=\"230\" y2=\"116\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"112\" x2=\"230\" y2=\"112\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"108\" x2=\"230\" y2=\"108\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"104\" x2=\"230\" y2=\"104\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"100\" x2=\"230\" y2=\"100\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"212\" y1=\"96\" x2=\"230\" y2=\"96\" stroke=\"#6B6357\" stroke-width=\"1.6\"/><text x=\"204\" y=\"100\" text-anchor=\"end\" font-size=\"12\" fill=\"#22201C\">40</text><line x1=\"225\" y1=\"92\" x2=\"230\" y2=\"92\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"88\" x2=\"230\" y2=\"88\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"84\" x2=\"230\" y2=\"84\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"80\" x2=\"230\" y2=\"80\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"220\" y1=\"76\" x2=\"230\" y2=\"76\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"72\" x2=\"230\" y2=\"72\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"68\" x2=\"230\" y2=\"68\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"64\" x2=\"230\" y2=\"64\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"225\" y1=\"60\" x2=\"230\" y2=\"60\" stroke=\"#6B6357\" stroke-width=\"1\"/><line x1=\"212\" y1=\"56\" x2=\"230\" y2=\"56\" stroke=\"#6B6357\" stroke-width=\"1.6\"/><text x=\"204\" y=\"60\" text-anchor=\"end\" font-size=\"12\" fill=\"#22201C\">50</text><rect x=\"230\" y=\"20\" width=\"22\" height=\"180\" rx=\"11\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2\"/><circle cx=\"241\" cy=\"204\" r=\"15\" fill=\"#E0582F\" stroke=\"#6B6357\" stroke-width=\"2\"/><rect x=\"236\" y=\"108\" width=\"10\" height=\"96\" rx=\"5\" fill=\"#E0582F\"/><line x1=\"252\" y1=\"108\" x2=\"330\" y2=\"108\" stroke=\"#2F5FD0\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"338\" y=\"112\" font-size=\"14\" font-weight=\"700\" fill=\"#2F5FD0\">액체의 높이</text><text x=\"241\" y=\"12\" text-anchor=\"middle\" font-size=\"12\" fill=\"#6B6357\">(℃)</text></svg>",
              "caption": "온도계의 눈금 읽기"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "47℃"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "40℃"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "30℃"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "37℃"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 6,
        "blocks": [
          {
            "kind": "p",
            "text": "온도에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "물체의 무게를 나타낸 것이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물체의 차갑고 따뜻한 정도를 수로 나타낸 것이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "빛의 밝기를 나타낸 것이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "시간을 나타낸 것이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 7,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 실험에서 20℃ 물 100 mL와 80℃ 물 100 mL를 섞으면 온도는 약 몇 ℃가 되는지 고르시오."
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 198\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"온도가 다른 물 섞기\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"190\" rx=\"14\" fill=\"#F7F9FB\"/><path d=\"M90 40 L90 150 Q90 162 102 162 L190 162 Q202 162 202 150 L202 40\" fill=\"none\" stroke=\"#6B6357\" stroke-width=\"2.5\"/><rect x=\"93\" y=\"72\" width=\"106\" height=\"88\" fill=\"#9CC3E8\" opacity=\"0.75\"/><text x=\"146\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#22201C\">20℃</text><text x=\"146\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">물 100 mL</text><path d=\"M300 40 L300 150 Q300 162 312 162 L400 162 Q412 162 412 150 L412 40\" fill=\"none\" stroke=\"#6B6357\" stroke-width=\"2.5\"/><rect x=\"303\" y=\"72\" width=\"106\" height=\"88\" fill=\"#E88A6A\" opacity=\"0.75\"/><text x=\"356\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#22201C\">80℃</text><text x=\"356\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">물 100 mL</text><text x=\"256\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#C24A26\">+</text><text x=\"460\" y=\"110\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#C24A26\">= ?</text></svg>",
              "caption": "온도가 다른 물 섞기"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "약 20℃"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "약 100℃"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "약 80℃"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "약 50℃"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 8,
        "blocks": [
          {
            "kind": "p",
            "text": "물체의 온도가 높을수록 나타나는 변화로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "입자가 멈춘다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물체가 항상 작아진다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물체의 입자가 빠르게 움직인다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물체의 무게가 줄어든다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 9,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 열의 전도가 일어나는 예는?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "햇볕을 쬐면 따뜻하다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "숟가락을 뜨거운 국에 담가 두었더니 손잡이가 따뜻해졌다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "에어컨 앞에서 시원함을 느낀다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "촛불 옆에 손을 대면 따뜻하다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 10,
        "blocks": [
          {
            "kind": "p",
            "text": "단열을 잘하는 방법으로 알맞지 않은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "뚜껑을 꼭 닫는다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "아이스박스 안쪽을 스티로폼으로 감싼다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "상자를 철판으로 만든다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "두꺼운 천으로 감싼다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 11,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 표의 ㉠에 들어갈 물질로 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "table",
              "headers": [
                "물질",
                "열이 전달되는 정도"
              ],
              "rows": [
                [
                  "구리",
                  "매우 잘 전달됨"
                ],
                [
                  "유리",
                  "보통"
                ],
                [
                  "㉠",
                  "잘 전달되지 않음"
                ],
                [
                  "나무",
                  "잘 전달되지 않음"
                ]
              ],
              "caption": "물질의 열 전도 비교"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "철"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "알루미늄"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "플라스틱"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "구리"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 12,
        "blocks": [
          {
            "kind": "p",
            "text": "따뜻한 물과 차가운 물을 섞을 때의 온도 변화로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "둘 다 계속 올라간다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "차가운 물만 온도가 내려간다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "뜨거운 물은 내려가고 차가운 물은 올라가 일정해진다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "뜨거운 물만 온도가 내려간다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 13,
        "blocks": [
          {
            "kind": "p",
            "text": "열이 이동하는 까닭으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "온도가 높은 곳에서 낮은 곳으로 열이 이동하기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물체의 무게가 다르기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물체의 모양이 다르기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "열은 이동하지 않는다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 14,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그림에서 햇볕과 같이 열이 전해지는 방법은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 178\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"햇볕과 태양열 조리기\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"170\" rx=\"14\" fill=\"#FFF8E7\"/><circle cx=\"80\" cy=\"50\" r=\"26\" fill=\"#F5B700\"/><line x1=\"108\" y1=\"62\" x2=\"120\" y2=\"60\" stroke=\"#F5B700\" stroke-width=\"4\" stroke-dasharray=\"8 5\"/><line x1=\"108\" y1=\"62\" x2=\"150\" y2=\"90\" stroke=\"#F5B700\" stroke-width=\"4\" stroke-dasharray=\"8 5\"/><line x1=\"108\" y1=\"62\" x2=\"170\" y2=\"120\" stroke=\"#F5B700\" stroke-width=\"4\" stroke-dasharray=\"8 5\"/><line x1=\"108\" y1=\"62\" x2=\"190\" y2=\"150\" stroke=\"#F5B700\" stroke-width=\"4\" stroke-dasharray=\"8 5\"/><rect x=\"210\" y=\"60\" width=\"180\" height=\"80\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2\"/><rect x=\"218\" y=\"68\" width=\"164\" height=\"64\" rx=\"6\" fill=\"#E6EEF8\" stroke=\"#8FA8C8\" stroke-width=\"1.5\"/><text x=\"300\" y=\"105\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#22201C\">태양열 조리기</text><text x=\"420\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" fill=\"#C24A26\">햇볕이 닿음</text></svg>",
              "caption": "햇볕과 열"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "복사"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "전도"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "용해"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "대류"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 15,
        "blocks": [
          {
            "kind": "p",
            "text": "물 100 g에 열을 가했더니 온도가 20℃에서 40℃로 올랐습니다. 온도가 몇 ℃ 올랐는지 쓰시오."
          }
        ],
        "inputKind": "count",
        "unit": "℃"
      }
    ]
  },
  {
    "n": 2,
    "title": "태양계와 별",
    "unit_tag": "5학년 과학 복습 · 태양계와 별",
    "tip": "행성의 순서와 별·별자리·달의 특징을 정리해요!",
    "color": "#D88A00",
    "blurb": "태양, 행성의 순서와 특징, 별·등급, 북극성, 달의 모양 변화",
    "qs": [
      {
        "no": 1,
        "blocks": [
          {
            "kind": "p",
            "text": "태양에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "태양계에서 가장 작은 행성이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "스스로 빛을 내지 못한다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "스스로 빛을 내는 별이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "지구의 위성이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 2,
        "blocks": [
          {
            "kind": "p",
            "text": "태양계에서 태양에 가장 가까운 행성은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "화성"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "지구"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "금성"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "수성"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 3,
        "blocks": [
          {
            "kind": "p",
            "text": "태양계 행성 중 크기가 가장 큰 행성은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "목성"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "토성"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "지구"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "해왕성"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 4,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 지구형 행성에 해당하지 않는 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "목성"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "금성"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "화성"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "수성"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 5,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그림의 ㉠에 들어갈 행성은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 136\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"태양계 행성의 순서\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"128\" rx=\"14\" fill=\"#F3F6FB\"/><circle cx=\"40\" cy=\"68\" r=\"24\" fill=\"#F5B700\"/><text x=\"40\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#22201C\">태양</text><circle cx=\"96\" cy=\"60\" r=\"6\" fill=\"#B8B0A3\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"96\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">수성</text><circle cx=\"146\" cy=\"60\" r=\"8\" fill=\"#E8C27A\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"146\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">금성</text><circle cx=\"196\" cy=\"60\" r=\"9\" fill=\"#5B9BD5\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"196\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">지구</text><circle cx=\"246\" cy=\"60\" r=\"7\" fill=\"#E07A5F\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"246\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#C24A26\">㉠</text><circle cx=\"296\" cy=\"60\" r=\"15\" fill=\"#D8A47F\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"296\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">목성</text><circle cx=\"346\" cy=\"60\" r=\"12\" fill=\"#D9C28C\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"346\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">토성</text><circle cx=\"396\" cy=\"60\" r=\"10\" fill=\"#9CC3E8\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"396\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">천왕성</text><circle cx=\"446\" cy=\"60\" r=\"10\" fill=\"#5B7BD5\" stroke=\"#6B6357\" stroke-width=\"1.2\"/><text x=\"446\" y=\"96\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">해왕성</text></svg>",
              "caption": "태양계 행성의 순서"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "목성"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "금성"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "수성"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "화성"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 6,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 표의 ㉠에 들어갈 행성은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "table",
              "headers": [
                "행성",
                "특징"
              ],
              "rows": [
                [
                  "㉠",
                  "태양계에서 가장 큰 행성"
                ],
                [
                  "토성",
                  "고리가 아름답다"
                ]
              ],
              "caption": "행성의 특징"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "지구"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "화성"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "목성"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "수성"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 7,
        "blocks": [
          {
            "kind": "p",
            "text": "별에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "별은 움직이지 않는다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "다른 별의 빛을 받아 빛난다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "지구 주위를 돈다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "스스로 빛을 내는 천체이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 8,
        "blocks": [
          {
            "kind": "p",
            "text": "밤하늘에서 별의 밝기를 비교할 때 사용하는 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "온도"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "등급"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "크기"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "거리"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 9,
        "blocks": [
          {
            "kind": "p",
            "text": "등급에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "등급 숫자가 클수록 밝다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "등급은 별의 나이를 나타낸다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "등급은 별의 색을 나타낸다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "등급 숫자가 작을수록 밝은 별이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 10,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그림의 ㉠ 별의 이름은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 208\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"북두칠성과 북극성\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"200\" rx=\"14\" fill=\"#1E2A44\"/><circle cx=\"60\" cy=\"130\" r=\"6\" fill=\"#FFF7D6\"/><circle cx=\"110\" cy=\"120\" r=\"6\" fill=\"#FFF7D6\"/><circle cx=\"150\" cy=\"100\" r=\"6\" fill=\"#FFF7D6\"/><circle cx=\"190\" cy=\"80\" r=\"6\" fill=\"#FFF7D6\"/><circle cx=\"260\" cy=\"70\" r=\"6\" fill=\"#FFF7D6\"/><circle cx=\"300\" cy=\"90\" r=\"6\" fill=\"#FFF7D6\"/><circle cx=\"320\" cy=\"130\" r=\"6\" fill=\"#FFF7D6\"/><polyline points=\"60,130 110,120 150,100 190,80\" fill=\"none\" stroke=\"#9CC3E8\" stroke-width=\"2\"/><polyline points=\"190,80 260,70 300,90 320,130\" fill=\"none\" stroke=\"#9CC3E8\" stroke-width=\"2\"/><line x1=\"190\" y1=\"80\" x2=\"420\" y2=\"40\" stroke=\"#F5B700\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/><circle cx=\"420\" cy=\"40\" r=\"8\" fill=\"#FFFFFF\"/><text x=\"420\" y=\"24\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#F5B700\">㉠</text><text x=\"110\" y=\"176\" font-size=\"13\" fill=\"#DCE6F5\">북두칠성 (국자 모양)</text></svg>",
              "caption": "북두칠성으로 북극성 찾기"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "북극성"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "견우성"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "시리우스"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "직녀성"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 11,
        "blocks": [
          {
            "kind": "p",
            "text": "북극성에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "낮에만 보인다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "별자리 중 가장 밝다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "북쪽 하늘에서 거의 움직이지 않아 방향을 알려 준다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "남쪽 하늘에서만 보인다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 12,
        "blocks": [
          {
            "kind": "p",
            "text": "별자리에 대한 설명으로 옳지 않은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "계절마다 볼 수 있는 별자리가 다르다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "별자리는 별들을 이어 만든 모양이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "별자리를 이루는 별들은 실제로 아주 가까이 모여 있다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "별자리를 이용하면 길을 찾을 수 있다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 13,
        "blocks": [
          {
            "kind": "p",
            "text": "달에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "달은 스스로 빛을 내지 못하고 태양 빛을 반사한다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "달은 스스로 빛을 낸다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "달은 하루에 한 번 지구를 돈다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "달은 행성이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 14,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그림의 ㉠에 들어갈 달의 모양은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 158\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"달의 모양 변화\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"150\" rx=\"14\" fill=\"#F3F6FB\"/><circle cx=\"70\" cy=\"66\" r=\"34\" fill=\"#2A3550\" opacity=\"0.15\"/><circle cx=\"70\" cy=\"66\" r=\"30\" fill=\"#2A3550\"/><circle cx=\"70\" cy=\"66\" r=\"30\" fill=\"none\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><text x=\"70\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" fill=\"#22201C\">삭</text><circle cx=\"196\" cy=\"66\" r=\"34\" fill=\"#2A3550\" opacity=\"0.15\"/><path d=\"M196 36 A30 30 0 0 1 196 96 Z\" fill=\"#F5B700\"/><circle cx=\"196\" cy=\"66\" r=\"30\" fill=\"none\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><text x=\"196\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" fill=\"#22201C\">상현달</text><circle cx=\"322\" cy=\"66\" r=\"34\" fill=\"#2A3550\" opacity=\"0.15\"/><circle cx=\"322\" cy=\"66\" r=\"30\" fill=\"#F5B700\"/><circle cx=\"322\" cy=\"66\" r=\"30\" fill=\"none\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><text x=\"322\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#C24A26\">㉠</text><circle cx=\"448\" cy=\"66\" r=\"34\" fill=\"#2A3550\" opacity=\"0.15\"/><path d=\"M448 36 A30 30 0 0 0 448 96 Z\" fill=\"#F5B700\"/><circle cx=\"448\" cy=\"66\" r=\"30\" fill=\"none\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><text x=\"448\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" fill=\"#22201C\">하현달</text></svg>",
              "caption": "달의 모양 변화"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "상현달"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "초승달"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "보름달"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "하현달"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 15,
        "blocks": [
          {
            "kind": "p",
            "text": "태양계에서 지구의 유일한 위성의 이름을 쓰시오."
          }
        ],
        "inputKind": "text"
      }
    ]
  },
  {
    "n": 3,
    "title": "용해와 용액",
    "unit_tag": "5학년 과학 복습 · 용해와 용액",
    "tip": "용매·용질·용액을 구별하고, 진하기를 비교해요!",
    "color": "#128C7E",
    "blurb": "용해, 용매·용질, 녹는 양과 온도, 진하기 비교",
    "qs": [
      {
        "no": 1,
        "blocks": [
          {
            "kind": "p",
            "text": "용액에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "두 물질이 섞이지 않은 것이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물질이 용매에 고르게 섞인 것이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물질이 가라앉아 있는 것이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "얼음이 녹은 것이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 2,
        "blocks": [
          {
            "kind": "p",
            "text": "소금물에서 용매는?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "소금"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "소금물"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "공기"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 3,
        "blocks": [
          {
            "kind": "p",
            "text": "소금물에서 용질은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "설탕"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "소금"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "소금물"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 4,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 용액이 아닌 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "흙탕물"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "설탕물"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "소금물"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "식초"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 5,
        "blocks": [
          {
            "kind": "p",
            "text": "물의 온도가 높을수록 설탕이 물에 녹는 양은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "0이 된다"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "변하지 않는다"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "줄어든다"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "많아진다"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 6,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그래프에서 알 수 있는 내용으로 옳은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 220\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"막대그래프\"><text x=\"230.0\" y=\"22\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#22201C\">물 100 g에 녹는 설탕의 양</text><line x1=\"44\" y1=\"186\" x2=\"448\" y2=\"186\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"34\" x2=\"44\" y2=\"186\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><rect x=\"71.5\" y=\"72.0\" width=\"46.0\" height=\"114.0\" rx=\"4\" fill=\"#5B9BD5\" opacity=\"0.78\"/><text x=\"94.5\" y=\"67.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">180 g</text><text x=\"94.5\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">10℃</text><rect x=\"172.5\" y=\"59.3\" width=\"46.0\" height=\"126.7\" rx=\"4\" fill=\"#5B9BD5\" opacity=\"0.78\"/><text x=\"195.5\" y=\"54.3\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">200 g</text><text x=\"195.5\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">20℃</text><rect x=\"273.5\" y=\"46.7\" width=\"46.0\" height=\"139.3\" rx=\"4\" fill=\"#5B9BD5\" opacity=\"0.78\"/><text x=\"296.5\" y=\"41.7\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">220 g</text><text x=\"296.5\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">30℃</text><rect x=\"374.5\" y=\"34.0\" width=\"46.0\" height=\"152.0\" rx=\"4\" fill=\"#5B9BD5\" opacity=\"0.78\"/><text x=\"397.5\" y=\"29.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">240 g</text><text x=\"397.5\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">40℃</text></svg>",
              "caption": "온도에 따른 설탕의 용해량"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "온도가 낮을수록 설탕이 많이 녹는다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물의 온도가 높을수록 설탕이 많이 녹는다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "설탕의 양은 온도와 관계없다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "10℃에서 설탕이 가장 많이 녹는다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 7,
        "blocks": [
          {
            "kind": "p",
            "text": "용해에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "물질이 굳는 현상이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물질이 용매에 고르게 섞이는 현상이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물질이 위로 뜨는 현상이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물질이 타는 현상이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 8,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 용액의 진하기를 비교하는 방법으로 알맞지 않은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "용액의 무게가 무거울수록 진하다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "용액의 색이 진할수록 진하다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "같은 양의 용액에 녹아 있는 용질의 양이 많을수록 진하다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "용질의 종류가 다르면 무조건 진하기가 같다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 9,
        "blocks": [
          {
            "kind": "p",
            "text": "같은 양의 물에 소금 10 g을 녹인 소금물과 20 g을 녹인 소금물 중 더 진한 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "비교할 수 없다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "둘이 같다"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "소금 20 g을 녹인 소금물"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "소금 10 g을 녹인 소금물"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 10,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 표의 ㉠에 들어갈 말은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "table",
              "headers": [
                "용액",
                "용매",
                "용질"
              ],
              "rows": [
                [
                  "소금물",
                  "물",
                  "소금"
                ],
                [
                  "㉠",
                  "물",
                  "설탕"
                ]
              ],
              "caption": "용액의 이름"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "설탕물"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "소금"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "식초"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "흙탕물"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 11,
        "blocks": [
          {
            "kind": "p",
            "text": "용질이 물에 녹는 양이 가장 많아지는 조건은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "물의 온도가 낮고, 젓는 경우"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "용질의 양이 아주 많은 경우"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물의 온도가 낮고, 덩어리가 크고, 가만히 두는 경우"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물의 온도가 높고, 용질을 가루로 만들고, 젓는 경우"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 12,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 물에 녹지 않는 물질은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "모래"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "식초"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "설탕"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "소금"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 13,
        "blocks": [
          {
            "kind": "p",
            "text": "같은 부피의 소금물과 맑은 물의 무게를 비교했을 때 소금물이 더 무거운 까닭은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "소금물의 온도가 높기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물의 양이 더 많기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "소금물의 부피가 더 크기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물에 소금이 녹아 들어가 무게가 늘었기 때문이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 14,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 실험에서 가장 진한 소금물은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 198\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"소금물 A, B, C\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"190\" rx=\"14\" fill=\"#F7F9FB\"/><path d=\"M30 42 L40 150 L140 150 L150 42\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2.2\"/><rect x=\"36\" y=\"80\" width=\"108\" height=\"68\" fill=\"#BBD9F2\" opacity=\"0.75\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#C24A26\">A</text><text x=\"90\" y=\"104\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">물 100 mL</text><text x=\"90\" y=\"126\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">소금 5 g</text><path d=\"M195 42 L205 150 L305 150 L315 42\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2.2\"/><rect x=\"201\" y=\"80\" width=\"108\" height=\"68\" fill=\"#BBD9F2\" opacity=\"0.75\"/><text x=\"255\" y=\"30\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#C24A26\">B</text><text x=\"255\" y=\"104\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">물 100 mL</text><text x=\"255\" y=\"126\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">소금 10 g</text><path d=\"M360 42 L370 150 L470 150 L480 42\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2.2\"/><rect x=\"366\" y=\"80\" width=\"108\" height=\"68\" fill=\"#BBD9F2\" opacity=\"0.75\"/><text x=\"420\" y=\"30\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#C24A26\">C</text><text x=\"420\" y=\"104\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">물 200 mL</text><text x=\"420\" y=\"126\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">소금 10 g</text></svg>",
              "caption": "소금 녹이기 비교"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "C"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "B"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "A"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "모두 같다"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 15,
        "blocks": [
          {
            "kind": "p",
            "text": "물 80 g에 소금 20 g을 녹여 소금물을 만들었습니다. 소금물의 무게는 몇 g인지 쓰시오."
          }
        ],
        "inputKind": "count",
        "unit": "g"
      }
    ]
  },
  {
    "n": 4,
    "title": "생물과 환경",
    "unit_tag": "5학년 과학 복습 · 생물과 환경",
    "tip": "생산자·소비자·분해자와 먹이 그물을 이어서 생각해요!",
    "color": "#2F5FD0",
    "blurb": "생태계 구성 요소, 먹이 사슬·먹이 그물, 환경 요인과 적응",
    "qs": [
      {
        "no": 1,
        "blocks": [
          {
            "kind": "p",
            "text": "생태계에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "곤충만 모아 놓은 것"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "생물과 생물이 아닌 환경이 서로 영향을 주고받는 전체"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물과 공기만을 말한다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "한 종류의 식물만을 말한다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 2,
        "blocks": [
          {
            "kind": "p",
            "text": "생산자에 해당하는 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "버섯"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "풀"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "곰팡이"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "사자"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 3,
        "blocks": [
          {
            "kind": "p",
            "text": "분해자의 예로 알맞은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "매"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "토끼"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "버섯"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "벼"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 4,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 먹이 사슬로 바르게 연결된 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "토끼 → 풀 → 여우"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "여우 → 토끼 → 풀"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "버섯 → 여우 → 풀"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "풀 → 토끼 → 여우"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 5,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 먹이 그물에서 뱀이 사라지면 나타날 수 있는 변화로 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 238\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"먹이 그물\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"230\" rx=\"14\" fill=\"#F3F8EF\"/><line x1=\"70\" y1=\"180\" x2=\"180\" y2=\"120\" stroke=\"#6B6357\" stroke-width=\"2\"/><circle cx=\"169.5\" cy=\"125.7\" r=\"3.5\" fill=\"#6B6357\"/><line x1=\"180\" y1=\"120\" x2=\"300\" y2=\"120\" stroke=\"#6B6357\" stroke-width=\"2\"/><circle cx=\"288.0\" cy=\"120.0\" r=\"3.5\" fill=\"#6B6357\"/><line x1=\"300\" y1=\"120\" x2=\"420\" y2=\"120\" stroke=\"#6B6357\" stroke-width=\"2\"/><circle cx=\"408.0\" cy=\"120.0\" r=\"3.5\" fill=\"#6B6357\"/><line x1=\"70\" y1=\"180\" x2=\"180\" y2=\"60\" stroke=\"#6B6357\" stroke-width=\"2\"/><circle cx=\"171.9\" cy=\"68.8\" r=\"3.5\" fill=\"#6B6357\"/><line x1=\"180\" y1=\"60\" x2=\"330\" y2=\"50\" stroke=\"#6B6357\" stroke-width=\"2\"/><circle cx=\"318.0\" cy=\"50.8\" r=\"3.5\" fill=\"#6B6357\"/><rect x=\"36\" y=\"164\" width=\"68\" height=\"32\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7F9474\" stroke-width=\"1.5\"/><text x=\"70\" y=\"185\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">풀</text><rect x=\"146\" y=\"104\" width=\"68\" height=\"32\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7F9474\" stroke-width=\"1.5\"/><text x=\"180\" y=\"125\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">메뚜기</text><rect x=\"266\" y=\"104\" width=\"68\" height=\"32\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7F9474\" stroke-width=\"1.5\"/><text x=\"300\" y=\"125\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">개구리</text><rect x=\"386\" y=\"104\" width=\"68\" height=\"32\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7F9474\" stroke-width=\"1.5\"/><text x=\"420\" y=\"125\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">뱀</text><rect x=\"146\" y=\"44\" width=\"68\" height=\"32\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7F9474\" stroke-width=\"1.5\"/><text x=\"180\" y=\"65\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">토끼</text><rect x=\"296\" y=\"34\" width=\"68\" height=\"32\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#7F9474\" stroke-width=\"1.5\"/><text x=\"330\" y=\"55\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#22201C\">여우</text></svg>",
              "caption": "먹이 그물"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "메뚜기가 없어진다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "개구리의 수가 늘어날 수 있다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "토끼가 없어진다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "풀의 수가 아주 줄어든다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 6,
        "blocks": [
          {
            "kind": "p",
            "text": "생물에게 영향을 주는 환경 요인이 아닌 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "빛"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "온도"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "친구의 별명"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 7,
        "blocks": [
          {
            "kind": "p",
            "text": "사막에 사는 식물의 적응 모습으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "잎이 가시로 변해 물이 빠져나가는 것을 막는다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "줄기가 없다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "잎이 아주 크고 넓다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물을 저장하지 못한다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 8,
        "blocks": [
          {
            "kind": "p",
            "text": "환경의 변화로 생물의 수가 줄어드는 까닭으로 알맞지 않은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "서식지 파괴"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "생물이 환경에 잘 적응한 경우"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "환경 오염"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "기후 변화"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 9,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 표의 ㉠에 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "table",
              "headers": [
                "역할",
                "예"
              ],
              "rows": [
                [
                  "생산자",
                  "식물"
                ],
                [
                  "소비자",
                  "㉠"
                ],
                [
                  "분해자",
                  "버섯, 곰팡이"
                ]
              ],
              "caption": "생물의 역할"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "곰팡이"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "버섯"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "동물"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "식물"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 10,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 서로 도움을 주고받는 관계는?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "여우와 토끼"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "매와 꿩"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "사자와 사슴"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "꿀벌과 꽃"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 11,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그림의 ㉠에 들어갈 생태계 구성 요소는?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 104\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"생태계의 구성 요소\"><rect x=\"6.0\" y=\"8\" width=\"152.0\" height=\"88\" rx=\"12\" fill=\"#F7F3EA\" stroke=\"#B9B1A2\" stroke-width=\"1.5\"/><text x=\"82.0\" y=\"30\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#C24A26\">㉠</text><text x=\"82.0\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">스스로 양분을</text><text x=\"82.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">만드는 생물</text><path d=\"M162.0 52.0 h16.0\" stroke=\"#6B6357\" stroke-width=\"2\"/><path d=\"M174.0 47.0 l6 5 l-6 5 z\" fill=\"#6B6357\"/><rect x=\"184.0\" y=\"8\" width=\"152.0\" height=\"88\" rx=\"12\" fill=\"#F7F3EA\" stroke=\"#B9B1A2\" stroke-width=\"1.5\"/><text x=\"260.0\" y=\"30\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#C24A26\">소비자</text><text x=\"260.0\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">다른 생물을</text><text x=\"260.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">먹는 생물</text><path d=\"M340.0 52.0 h16.0\" stroke=\"#6B6357\" stroke-width=\"2\"/><path d=\"M352.0 47.0 l6 5 l-6 5 z\" fill=\"#6B6357\"/><rect x=\"362.0\" y=\"8\" width=\"152.0\" height=\"88\" rx=\"12\" fill=\"#F7F3EA\" stroke=\"#B9B1A2\" stroke-width=\"1.5\"/><text x=\"438.0\" y=\"30\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#C24A26\">분해자</text><text x=\"438.0\" y=\"50\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">죽은 생물을</text><text x=\"438.0\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"#22201C\">분해하는 생물</text></svg>",
              "caption": "생태계의 구성 요소"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "포식자"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "판매자"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "생산자"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "환경"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 12,
        "blocks": [
          {
            "kind": "p",
            "text": "생물이 환경에 적응한 예로 옳지 않은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "물고기의 지느러미"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "사람이 날씨에 따라 옷을 갈아입지 않는 것"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "선인장의 가시"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "북극곰의 흰 털"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 13,
        "blocks": [
          {
            "kind": "p",
            "text": "먹이 사슬과 먹이 그물의 관계로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "소비자는 셋 이상일 수 없다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "여러 개의 먹이 사슬이 얽혀 있는 것이 먹이 그물이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "생산자는 먹이 그물에 포함되지 않는다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "먹이 그물은 먹이 사슬과 관계없다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 14,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 세 가지 사례가 생태계에 미치는 공통점으로 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 132\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"카드\"><rect x=\"8.0\" y=\"8\" width=\"162.7\" height=\"116\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#B9B1A2\" stroke-width=\"1.5\"/><text x=\"89.3\" y=\"32\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#C24A26\">㉠</text><text x=\"89.3\" y=\"54\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">강에 폐수를</text><text x=\"89.3\" y=\"73\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">버림</text><rect x=\"178.7\" y=\"8\" width=\"162.7\" height=\"116\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#B9B1A2\" stroke-width=\"1.5\"/><text x=\"260.0\" y=\"32\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#C24A26\">㉡</text><text x=\"260.0\" y=\"54\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">숲을 태워</text><text x=\"260.0\" y=\"73\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">밭을 만듦</text><rect x=\"349.3\" y=\"8\" width=\"162.7\" height=\"116\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#B9B1A2\" stroke-width=\"1.5\"/><text x=\"430.7\" y=\"32\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#C24A26\">㉢</text><text x=\"430.7\" y=\"54\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">공장에서</text><text x=\"430.7\" y=\"73\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"#22201C\">연기가 나옴</text></svg>",
              "caption": "환경 오염 사례"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "생물의 서식지를 파괴하거나 오염시킨다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "환경을 깨끗하게 만든다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "생물의 수를 늘린다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "생물에게 아무 영향이 없다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 15,
        "blocks": [
          {
            "kind": "p",
            "text": "생물이 살아가는 데 영향을 주는 빛, 물, 온도, 흙 등을 무엇이라고 하는지 쓰시오."
          }
        ],
        "inputKind": "text"
      }
    ]
  },
  {
    "n": 5,
    "title": "날씨와 생활 · 물체의 운동 · 산과 염기",
    "unit_tag": "5학년 과학 복습 · 날씨·운동·산과 염기",
    "tip": "일기도 읽기, 빠르기 비교, 리트머스 종이의 색 변화를 기억해요!",
    "color": "#7448C2",
    "blurb": "날씨 요소와 일기도, 고기압·저기압, 물체의 운동·빠르기, 산성·염기성",
    "qs": [
      {
        "no": 1,
        "blocks": [
          {
            "kind": "p",
            "text": "날씨에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "우리 생활과 관계없다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "아주 오랜 기간의 평균 상태이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "일 년 동안의 평균 상태이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "하루 동안의 기온, 바람, 구름, 비 등의 상태이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 2,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 중 날씨와 관련된 요소가 아닌 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "기온"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "사과의 무게"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "바람"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "구름"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 3,
        "blocks": [
          {
            "kind": "p",
            "text": "우리나라에서 여름에 비가 많이 오는 까닭으로 알맞은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "차고 건조한 북서 계절풍이 불어오기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "따뜻하고 습한 남동 계절풍이 불어오기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "기온이 아주 낮기 때문이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "바람이 전혀 불지 않기 때문이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 4,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 일기도에서 'H'가 나타내는 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 188\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"일기도 기호\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"180\" rx=\"14\" fill=\"#EAF2F8\"/><ellipse cx=\"140\" cy=\"94\" rx=\"90\" ry=\"60\" fill=\"none\" stroke=\"#2F5FD0\" stroke-width=\"2\"/><ellipse cx=\"140\" cy=\"94\" rx=\"55\" ry=\"36\" fill=\"none\" stroke=\"#2F5FD0\" stroke-width=\"1.5\"/><text x=\"140\" y=\"104\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#2F5FD0\">H</text><ellipse cx=\"390\" cy=\"92\" rx=\"82\" ry=\"56\" fill=\"none\" stroke=\"#C24A26\" stroke-width=\"2\"/><ellipse cx=\"390\" cy=\"92\" rx=\"48\" ry=\"32\" fill=\"none\" stroke=\"#C24A26\" stroke-width=\"1.5\"/><text x=\"390\" y=\"104\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#C24A26\">L</text><text x=\"140\" y=\"166\" text-anchor=\"middle\" font-size=\"12\" fill=\"#6B6357\">고기압 / 저기압?</text></svg>",
              "caption": "일기도의 고기압과 저기압"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "저기압"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "태풍"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "장마"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "고기압"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 5,
        "blocks": [
          {
            "kind": "p",
            "text": "고기압이 다가오면 날씨는?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "대체로 맑다"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "눈이 많이 온다"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "흐리고 비가 온다"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "항상 태풍이 온다"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 6,
        "blocks": [
          {
            "kind": "p",
            "text": "물체의 운동에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "물체의 위치가 시간에 따라 바뀌는 것이다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "물체가 가만히 있는 것이다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "물체의 색이 바뀌는 것이다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "물체의 무게가 변하는 것이다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 7,
        "blocks": [
          {
            "kind": "p",
            "text": "빠르기가 가장 빠른 것을 찾는 방법으로 알맞은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "무게를 비교한다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "색을 비교한다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "부피를 비교한다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "같은 거리를 가는 데 걸린 시간을 비교한다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 8,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 그래프에서 알 수 있는 내용으로 옳은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 220\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"막대그래프\"><text x=\"230.0\" y=\"22\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#22201C\">힘의 크기와 공이 굴러간 거리</text><line x1=\"44\" y1=\"186\" x2=\"448\" y2=\"186\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"34\" x2=\"44\" y2=\"186\" stroke=\"#6B6357\" stroke-width=\"1.5\"/><rect x=\"88.3\" y=\"135.3\" width=\"46.0\" height=\"50.7\" rx=\"4\" fill=\"#E07A5F\" opacity=\"0.78\"/><text x=\"111.3\" y=\"130.3\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">20 cm</text><text x=\"111.3\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">1 N</text><rect x=\"223.0\" y=\"84.7\" width=\"46.0\" height=\"101.3\" rx=\"4\" fill=\"#E07A5F\" opacity=\"0.78\"/><text x=\"246.0\" y=\"79.7\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">40 cm</text><text x=\"246.0\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">2 N</text><rect x=\"357.7\" y=\"34.0\" width=\"46.0\" height=\"152.0\" rx=\"4\" fill=\"#E07A5F\" opacity=\"0.78\"/><text x=\"380.7\" y=\"29.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#22201C\">60 cm</text><text x=\"380.7\" y=\"204.0\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#22201C\">3 N</text></svg>",
              "caption": "힘과 이동 거리"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "힘이 클수록 물체가 더 멀리 이동한다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "힘이 작을수록 더 멀리 이동한다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "1 N일 때 가장 멀리 간다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "힘의 크기는 이동 거리와 관계없다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 9,
        "blocks": [
          {
            "kind": "p",
            "text": "산성 용액에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "레몬즙, 식초처럼 신맛이 나고 푸른색 리트머스 종이를 붉게 바꾼다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "아무 맛도 나지 않는다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "비눗물처럼 미끄럽고 쓴맛이 난다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "붉은색 리트머스 종이를 푸르게 바꾼다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 10,
        "blocks": [
          {
            "kind": "p",
            "text": "염기성 용액에 대한 설명으로 옳은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "금속을 녹슬게 한다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "푸른색 리트머스 종이를 붉게 바꾼다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "신맛이 난다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "비눗물처럼 미끄럽고 붉은색 리트머스 종이를 푸르게 바꾼다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 11,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 실험에서 양배추 지시약이 빨간색으로 변한 A 용액으로 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "svg",
              "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 194\" width=\"100%\" style=\"max-width:520px;height:auto\" role=\"img\" aria-label=\"양배추 지시약 색 변화\"><rect x=\"4\" y=\"4\" width=\"512\" height=\"186\" rx=\"14\" fill=\"#F7F9FB\"/><path d=\"M30 46 L40 140 L140 140 L150 46\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2.2\"/><rect x=\"36\" y=\"76\" width=\"108\" height=\"62\" fill=\"#D9534F\" opacity=\"0.7\"/><text x=\"90\" y=\"34\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#C24A26\">A</text><text x=\"90\" y=\"114\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#FFFFFF\">빨간색</text><path d=\"M195 46 L205 140 L305 140 L315 46\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2.2\"/><rect x=\"201\" y=\"76\" width=\"108\" height=\"62\" fill=\"#8E6BBF\" opacity=\"0.7\"/><text x=\"255\" y=\"34\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#C24A26\">B</text><text x=\"255\" y=\"114\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#FFFFFF\">보라색</text><path d=\"M360 46 L370 140 L470 140 L480 46\" fill=\"#FFFFFF\" stroke=\"#6B6357\" stroke-width=\"2.2\"/><rect x=\"366\" y=\"76\" width=\"108\" height=\"62\" fill=\"#3B7DD8\" opacity=\"0.7\"/><text x=\"420\" y=\"34\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#C24A26\">C</text><text x=\"420\" y=\"114\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#FFFFFF\">파란색</text><text x=\"256\" y=\"168\" text-anchor=\"middle\" font-size=\"12\" fill=\"#6B6357\">양배추 지시약을 넣었을 때</text></svg>",
              "caption": "양배추 지시약의 색 변화"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "베이킹소다 물"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "석회수"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "비눗물"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "식초"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 12,
        "blocks": [
          {
            "kind": "p",
            "text": "산성 용액과 염기성 용액을 섞으면?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "서로의 성질이 약해진다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "아무 변화가 없다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "폭발한다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "더 강한 산성이 된다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 13,
        "blocks": [
          {
            "kind": "p",
            "text": "다음 표의 ㉠에 들어갈 날씨로 알맞은 것은?"
          },
          {
            "kind": "diagram",
            "spec": {
              "kind": "table",
              "headers": [
                "날씨",
                "생활 모습"
              ],
              "rows": [
                [
                  "비가 오는 날",
                  "우산을 쓴다"
                ],
                [
                  "㉠",
                  "겉옷을 챙긴다"
                ]
              ],
              "caption": "날씨와 생활"
            }
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "기온이 아주 높을 때"
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "기온이 낮아질 때"
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "비가 올 때"
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "바람이 없을 때"
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 14,
        "blocks": [
          {
            "kind": "p",
            "text": "날씨 정보가 우리 생활에 이용되는 예로 알맞지 않은 것은?"
          },
          {
            "kind": "opt",
            "marker": "①",
            "text": "친구의 생일을 정한다."
          },
          {
            "kind": "opt",
            "marker": "②",
            "text": "우산을 준비한다."
          },
          {
            "kind": "opt",
            "marker": "③",
            "text": "농사 계획을 세운다."
          },
          {
            "kind": "opt",
            "marker": "④",
            "text": "옷차림을 정한다."
          }
        ],
        "inputKind": "opt"
      },
      {
        "no": 15,
        "blocks": [
          {
            "kind": "p",
            "text": "물체가 200 cm를 가는 데 10초가 걸렸습니다. 이 물체의 빠르기는 1초에 몇 cm인지 쓰시오."
          }
        ],
        "inputKind": "count",
        "unit": "cm"
      }
    ]
  }
];
