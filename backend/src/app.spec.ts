import { Test } from "@nestjs/testing";
import request = require("supertest");
import { PrismaService } from "./orm/prisma.service";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { WebsocketAdapter } from "./socket/gateway.adapter";

it("initializes the API, socket adapter and routes without a live database", async () => {
  const original = process.env.JWT_SECRET;
  process.env.JWT_SECRET = "test-only";
  try {
    const { AppModule } = await import("./app.module");
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue({})
      .compile();
    const app = moduleRef.createNestApplication();
    try {
      app.useWebSocketAdapter(new WebsocketAdapter(app));
      await app.init();
      const doc = SwaggerModule.createDocument(app, new DocumentBuilder().build());
      expect(doc.paths["/api/images"].post).toBeDefined();
      await request(app.getHttpServer()).post("/api/images").expect(401);
    } finally {
      await app.close();
    }
  } finally {
    if (original === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = original;
  }
});
