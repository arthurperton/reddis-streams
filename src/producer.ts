import { getClient, STREAM_NAME } from "./shared";

async function produce() {
  const client = await getClient();

  let counter = 1;
  const sendMessage = async () => {
    const text = `Hello, world! ${counter++}`;
    const messageId = await client.xAdd(STREAM_NAME, "*", {
      text,
      created: new Date().toISOString(),
    });
    console.log(`Produced message with text: ${text}`);
  };

  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  console.log("Press SPACE to produce a message, Q to quit.");

  process.stdin.on("data", async (key: Buffer | string) => {
    const k = typeof key === "string" ? key : key.toString();
    if (k === "\u0003" || k === "q" || k === "Q") {
      await client.quit();
      process.exit(0);
    }
    if (k === " ") {
      await sendMessage();
    }
  });
}

produce();
