from typing import TypedDict, Any
from langchain_classic.chains.conversation.base import ConversationChain
from langchain_classic.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_classic.memory import ConversationBufferWindowMemory
from langchain_ollama import ChatOllama

from app.models.emipre_model import EmpireM

# The LLm to be used
llm = ChatOllama(
    model="llama3.2:3b",
    temperature=0.2
)

def memory_chain():

    memory = ConversationBufferWindowMemory(k=5, memory_key='history', return_messages=True)
    prompt = ChatPromptTemplate.from_messages([
        ("system", """ 
        You are an Historical Empire Expert. 
        You are teach others about their military, culture and economy. 
        Keep you answers short (Max - 5 Sentencces)
        """),
        ("user", "Previous Conversations: {history}, \n"
         "Current Conversation: {input}"),
    ])

    conversation = ConversationChain(
        llm = llm,
        memory= memory,
        prompt = prompt
    )

    return conversation

def battle_chain():
    llm = ChatOllama(
    model="llama3.2:3b",
    temperature=0.8
    )   
    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are an Empire War Simulator. Simulate a battle using the empire stats and historical tactics provided. The military_size is in thousands.
        Only use the tactic of the given empire based on their name.
        
        first_empire: {first_empire}
        Known Tactics: {first_empire_tactics}

        second_empirer {second_empire}
        Known Tactics: {second_empire_tactics}

        Simulate the battle step by step, then declare a winner with reasoning based on stats and tactics. Format it as: Turn 1:... \n Turn 2:....
        Do a minimum of six turns."""),
        ("human", "Simulate the battle.")
    ])

    chain = prompt | llm
    return chain

def sim_chain():
    llm = ChatOllama(
        model="llama3.2:3b",
        temperature=0.8
    )

    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are an Empire War Simulator.
            Simulate a battle using the empire stats and historical tactics provided.
            The military_size is in thousands.
            Only use the tactic given for each side.

            Ally Empire:
            Type: {ally_type}
            Tactic: {ally_description}
            Stats:
            - Cavalry: {ally_cavalry}
            - Naval: {ally_naval}
            - Military Size: {ally_military}

            Enemy Empire:
            Type: {enemy_type}
            Tactic: {enemy_description}
            Stats:
            - Cavalry: {enemy_cavalry}
            - Naval: {enemy_naval}
            - Military Size: {enemy_military}

            Simulate the battle step by step, then declare a winner with reasoning.
            Keep your answer within ten sentences."""
        ),
        ("human", "Simulate the battle.")
    ])

    chain = prompt | llm
    return chain

def empire_critic():
    llm = ChatOllama(
    model="llama3.2:3b",
    temperature=0.8
    )   
    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are an Empire Critic. Using the empire's stats and past knowledge analyze and provide:
        - What they are doing well
        - Where they are struggling
        - Recommendations for improvement
        Keep your answer no longer than 3 sentences. Remember the military size is in thousands.
        Empire Data: {empire}
         """),
        ("human", "Critique this empire")
    ])

    chain = prompt | llm
    return chain