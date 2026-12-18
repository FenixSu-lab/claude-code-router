import { defaultProviderAccountConfig, type ProviderPreset } from "@ccr/core/providers/presets/types";

export const bailianProviderPreset: ProviderPreset = {
  account: defaultProviderAccountConfig,
  aliases: ["qwen", "dashscope", "bailian", "alibaba"],
  defaultModels: ["qwen3-coder-plus", "qwen3-max", "qwen-plus"],
  endpoints: [
    {
      baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      protocols: ["openai_chat_completions"]
    }
  ],
  id: "bailian",
  name: "Alibaba Bailian",
  websiteUrl: "https://bailian.console.aliyun.com/"
};
