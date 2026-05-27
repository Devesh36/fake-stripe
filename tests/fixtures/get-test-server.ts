import { afterEach } from "bun:test"
import ky from "ky"
import { StripeServer, type StripeServerOptions } from "../../lib/index"

type TestApi = ReturnType<typeof ky.create>
export type TestKy = TestApi
export type TestServer = StripeServer
export type TestServerContext = {
  server: TestServer
  ky: TestKy
}

const testServers = new Set<TestServer>()

afterEach(async () => {
  await Promise.all([...testServers].map((server) => server.stop()))
  testServers.clear()
})

export async function getTestServer(
  options: StripeServerOptions = {},
): Promise<TestServerContext> {
  const server = new StripeServer(options)
  await server.start()
  testServers.add(server)

  return {
    server,
    ky: ky.create({
      prefix: server.url,
      throwHttpErrors: false,
    }),
  }
}
