import { defineConfig } from "kubb/config";
import { pluginTs } from "@kubb/plugin-ts";
import { pluginAxios } from "@kubb/plugin-axios";
import { adapterOas } from "@kubb/adapter-oas";
import { pluginReactQuery } from "@kubb/plugin-react-query";

export default defineConfig({
  name: "test",
  input: "http://localhost:8000/openapi.json",
  output: { path: "./src/gen", clean: true },
  adapter: adapterOas(),
  plugins: [
    pluginTs({
      output: { path: "models" },
      group: {
        type: "tag",
      },
    }),
    pluginAxios({
      baseURL: "http://localhost:8000",
      output: { path: "clients" },
      group: { type: "tag" },
    }),
    pluginReactQuery({ hooks: true, group: { type: "tag" } }),
  ],
});
