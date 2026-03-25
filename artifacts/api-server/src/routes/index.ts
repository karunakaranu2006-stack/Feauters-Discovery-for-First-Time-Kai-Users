import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import featuresRouter from "./features";
import userRouter from "./user";
import activityRouter from "./activity";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/features", featuresRouter);
router.use("/user", userRouter);
router.use("/activity", activityRouter);

export default router;
