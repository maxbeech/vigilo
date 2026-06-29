export type Framework = {
  slug: string;
  name: string;
  desc: string;
  why: string;
  quickstart: string;
  faqs: { q: string; a: string }[];
};

export const FRAMEWORKS: Framework[] = [
  {
    slug: "langchain",
    name: "LangChain",
    desc: "Monitor LangChain agents and chains with Vigilo — capture every LLM call, tool use, and token cost in real time.",
    why: "LangChain is the most widely used agent framework but its built-in tracing (LangSmith) is coupled to one provider. Vigilo gives you framework-agnostic observability.",
    quickstart: `from langchain_openai import ChatOpenAI
from vigilo.integrations.langchain import VigigloCallbackHandler

handler = VigigloCallbackHandler(api_key="vg_...")
llm = ChatOpenAI(callbacks=[handler])`,
    faqs: [
      { q: "Does Vigilo replace LangSmith for LangChain?", a: "Yes — Vigilo captures all LangChain traces via the callback handler and works alongside or instead of LangSmith." },
      { q: "What LangChain versions does Vigilo support?", a: "Vigilo supports LangChain v0.1+ and LangChain v0.2+ (both langchain and langchain_core)." },
    ],
  },
  {
    slug: "crewai",
    name: "CrewAI",
    desc: "Add observability to your CrewAI multi-agent pipelines — trace agent handoffs, tool calls, and per-crew token costs.",
    why: "CrewAI orchestrates multiple agents collaborating on tasks. Vigilo surfaces which agent in the crew is slow, expensive, or failing.",
    quickstart: `from vigilo import Vigilo
vigilo = Vigilo(api_key="vg_...")

@vigilo.trace("research-crew")
def run_crew(topic: str):
    crew = Crew(agents=[researcher, writer], tasks=tasks)
    return crew.kickoff(inputs={"topic": topic})`,
    faqs: [
      { q: "Can Vigilo trace individual agents inside a crew?", a: "Yes — Vigilo captures spans for each agent task, so you can see which agent in the crew consumed the most tokens or had the highest latency." },
    ],
  },
  {
    slug: "autogen",
    name: "AutoGen",
    desc: "Instrument AutoGen multi-agent conversations with Vigilo — log every message exchange, cost, and latency across agents.",
    why: "AutoGen's conversational multi-agent pattern creates complex chains of LLM calls. Vigilo makes the full conversation tree visible as a trace waterfall.",
    quickstart: `from vigilo.integrations.autogen import patch_autogen
patch_autogen(api_key="vg_...")

# Now all AutoGen agents are automatically traced`,
    faqs: [
      { q: "Does Vigilo work with AutoGen 0.4+?", a: "Yes — Vigilo supports the AutoGen 0.4 event-driven API and the older ConversableAgent API." },
    ],
  },
  {
    slug: "llamaindex",
    name: "LlamaIndex",
    desc: "Monitor LlamaIndex RAG pipelines and agents with Vigilo — trace every retrieval, rerank, and LLM synthesis step.",
    why: "LlamaIndex powers complex RAG and agentic workflows. Vigilo shows you exactly where latency and cost accumulate across retrieval and generation stages.",
    quickstart: `from vigilo.integrations.llamaindex import VigillCallbackManager
from llama_index.core import Settings

Settings.callback_manager = VigillCallbackManager(api_key="vg_...")`,
    faqs: [
      { q: "Can Vigilo trace LlamaIndex query engines?", a: "Yes — Vigilo hooks into LlamaIndex's callback system to capture retrieval queries, reranking, and synthesis LLM calls as separate spans." },
    ],
  },
  {
    slug: "openai-agents",
    name: "OpenAI Agents",
    desc: "Monitor OpenAI Agents SDK pipelines with Vigilo — trace handoffs, tool calls, and streaming responses end to end.",
    why: "The OpenAI Agents SDK introduced handoffs and built-in tool use. Vigilo captures the complete agent graph including sub-agent calls and tool invocations.",
    quickstart: `from vigilo.integrations.openai_agents import patch_openai_agents
patch_openai_agents(api_key="vg_...")

# All Agent runs and handoffs are now traced`,
    faqs: [
      { q: "Does Vigilo support streaming with OpenAI Agents?", a: "Yes — Vigilo buffers streaming chunks and records the full assembled response with accurate token counts and latency." },
    ],
  },
  {
    slug: "semantic-kernel",
    name: "Semantic Kernel",
    desc: "Add Vigilo observability to Microsoft Semantic Kernel pipelines — trace plugin calls, planner steps, and memory reads.",
    why: "Semantic Kernel's plugin and planner architecture creates multi-step LLM workflows. Vigilo turns each step into a named span so you can profile the full pipeline.",
    quickstart: `from vigilo.integrations.semantic_kernel import VigillKernelPlugin

kernel = Kernel()
kernel.add_plugin(VigillKernelPlugin(api_key="vg_..."), "vigilo")`,
    faqs: [
      { q: "Does Vigilo support the Semantic Kernel .NET SDK?", a: "Currently Vigilo ships Python + JS SDKs. The HTTP ingest endpoint is language-agnostic, so .NET teams can instrument via direct HTTP or OpenTelemetry." },
    ],
  },
];

export function getFramework(slug: string): Framework | undefined {
  return FRAMEWORKS.find((f) => f.slug === slug);
}
