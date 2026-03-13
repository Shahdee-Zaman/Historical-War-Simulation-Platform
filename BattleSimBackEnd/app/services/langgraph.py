from typing import TypedDict, Any, Annotated

from langchain_core.messages import HumanMessage, AIMessage, BaseMessage
from langchain_ollama import ChatOllama
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import StateGraph, add_messages

chat = ChatOllama(model="llama3.2:3b", temperature= 3.23)

