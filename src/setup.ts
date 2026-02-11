import { getClient, GROUP_NAME, STREAM_NAME } from "./shared";

async function setup() {
  const client = await getClient();

  try {
    await client.xGroupCreate(STREAM_NAME, GROUP_NAME, "$", { MKSTREAM: true });
    console.log("Stream and Consumer Group successfully created.");
  } catch (e: any) {
    if (e.message.includes("BUSYGROUP")) {
      console.log("Group already exists, no action required.");
    } else {
      console.error("Setup error:", e);
    }
  } finally {
    await client.quit();
  }
}

setup();
