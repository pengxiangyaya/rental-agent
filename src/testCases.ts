import axios from "axios";

interface TestRound {
  session_id: string;
  user_input: string;
}

interface TestCase {
  name: string;
  rounds: TestRound[];
}

const BASE_URL = "http://localhost:8191/api/v1/chat";

const TEST_CASES: TestCase[] = [
  {
    name: "用例1-东城区精装两居无房源",
    rounds: [
      {
        session_id: "EV-43",
        user_input: "东城区精装两居，租金 5000 以内，离地铁 500 米以内的有吗？",
      },
    ],
  },
  {
    name: "用例2-西城一居近地铁及追问所有房源",
    rounds: [
      {
        session_id: "EV-46",
        user_input: "西城区离地铁近的一居室有吗？按离地铁从近到远排。",
      },
      {
        session_id: "EV-46",
        user_input: "还有其他的吗？把所有符合条件的都给出来",
      },
    ],
  },
  {
    name: "用例3-海淀两居近地铁及租最近一套",
    rounds: [
      {
        session_id: "EV-45",
        user_input: "海淀区离地铁近的两居有吗？按离地铁从近到远排一下。",
      },
      {
        session_id: "EV-45",
        user_input: "就租最近的那套吧。",
      },
    ],
  },
];

async function run() {
  for (const testCase of TEST_CASES) {
    console.log(`\n==== ${testCase.name} ====`);
    for (const round of testCase.rounds) {
      console.log(`\n[session_id=${round.session_id}] user: ${round.user_input}`);
      try {
        const resp = await axios.post(BASE_URL, {
          model_ip: "127.0.0.1",
          session_id: round.session_id,
          message: round.user_input,
        });
        console.log("raw response:", JSON.stringify(resp.data, null, 2));

        const { response } = resp.data as { response: string };
        // 如果是房源查询完成，response 是 JSON 字符串
        try {
          const parsed = JSON.parse(response);
          console.log("parsed.response.message:", parsed.message);
          console.log("parsed.response.houses:", parsed.houses);
        } catch {
          console.log("plain.response:", response);
        }
      } catch (e) {
        console.error("request error:", e);
      }
    }
  }
}

run().catch((e) => {
  console.error("test run error:", e);
});

