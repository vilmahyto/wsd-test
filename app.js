import { Hono } from "jsr:@hono/hono@4.6.5";
import { cors } from "jsr:@hono/hono@4.6.5/cors";
import * as feedbackRepository from "./feedbackRepository.js";

const app = new Hono();
app.use("/*", cors());

app.get("/feedbacks/1", async (c) => {
    const count = await feedbackRepository.count(1);
    return c.json({count});
});

app.get("/feedbacks/2", async (c) => {
    const count = await feedbackRepository.count(2);
    return c.json({count});
});

app.get("/feedbacks/3", async (c) => {
    const count = await feedbackRepository.count(3);
    return c.json({count});
});

app.post("/feedbacks/1", async (c) => {
    const count = await feedbackRepository.increment(1);
    return c.json({count});
});

app.post("/feedbacks/2", async (c) => {
    const count = await feedbackRepository.increment(2);
    return c.json({count});
});

app.post("/feedbacks/3", async (c) => {
    const count = await feedbackRepository.increment(3);
    return c.json({count});
});

export default app;
