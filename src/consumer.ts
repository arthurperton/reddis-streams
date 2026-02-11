import { getClient, STREAM_NAME, GROUP_NAME } from "./shared";

const CONSUMER_NAME = `consumer-${process.pid}`;

async function consume() {
  const client = await getClient();
  console.log(`${CONSUMER_NAME} started and waiting for messages...`);

  while (true) {
    try {
      // BLOCK: 0 means infinite waiting, or use 5000ms
      const response = await client.xReadGroup(
        GROUP_NAME,
        CONSUMER_NAME,
        { key: STREAM_NAME, id: ">" },
        { COUNT: 1, BLOCK: 5000 },
      );

      if (response) {
        for (const { messages } of response as any[]) {
          for (const {
            id,
            message: { text },
          } of messages) {
            console.log(`processing message: ${text}`);

            // Simulate processing time
            await new Promise((r) => setTimeout(r, 1000));

            // Confirm completion
            await client.xAck(STREAM_NAME, GROUP_NAME, id);
            console.log("done");
          }
        }
      }
    } catch (err) {
      console.error("Consumer error:", err);
    }
  }
}

consume();
