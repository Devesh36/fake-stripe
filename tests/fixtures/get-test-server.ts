import { afterEach } from "bun:test"
import { StripeServer, type StripeServerOptions } from "../../lib/index"

export interface TestFixture {
  url: string
  server: StripeServer
}

export const getTestServer = async (
  options: StripeServerOptions = {},
): Promise<TestFixture> => {
  const server = new StripeServer(options)
  const url = await server.start()

  afterEach(async () => {
    await server.stop()
  })

  return {
    url,
    server,
  }
}
