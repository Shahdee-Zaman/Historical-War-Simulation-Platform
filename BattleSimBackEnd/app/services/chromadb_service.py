import random
from typing import Any
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_ollama import OllamaEmbeddings
import hashlib


PERSIST_DIRECTORY = "app/chroma_store"
EMBEDDING = OllamaEmbeddings(model="nomic-embed-text")
COLLECTION = 'siege_tactics'


vector_store: dict[str, Chroma] = {}

def generate_id(description:str) -> str:
    return hashlib.sha256(description.encode()).hexdigest()

def get_vector_store(collection:str = COLLECTION) -> Chroma:
    if collection not in vector_store:
        vector_store[collection] = Chroma(
            collection_name= collection,
            persist_directory="app/chroma_store",
            embedding_function=EMBEDDING
        )
    return vector_store[collection]


def get_all(collection = COLLECTION) -> dict[str, Any]:
    db_instance = get_vector_store(collection=collection)
    return db_instance.get()


def random_tactics(amount:int = 1, collection = COLLECTION):
    db_instance = get_vector_store(collection=collection)
    all_ids = get_all(collection)['ids']
    random_ids = random.sample(all_ids, amount)
    result = db_instance.get(
    ids=random_ids,
    include=['metadatas', 'documents'])
    return {
        'documents': result['documents'],
        'metadatas': result['metadatas']
    }


def ingest_battle_tactics(game_tactics, collection = "game_tactics"):
    db_instance = get_vector_store(collection=collection)
    docs= [
    Document(page_content=tactic["description"], metadata={"type": tactic['type']})
    for tactic in game_tactics
    ]
    ids = [generate_id(tactic["description"]) for tactic in game_tactics]
    db_instance.add_documents(docs, ids=ids)
    return len(game_tactics)


def ingest_tactic(siege_tactics: list[dict[str,Any]], collection = "siege_tactics"):
    db_instance = get_vector_store(collection=collection)
    # Store description along with metadata from tactic
    docs= [
        Document(page_content=siege["description"], metadata={"empire": siege['empire']})
        for siege in siege_tactics
    ]
    # Auto generate id from hashed description, ensure NO dupicates!
    ids = [generate_id(siege["description"]) for siege in siege_tactics]
    db_instance.add_documents(docs, ids=ids)
    # Return the amount of tactics stored
    return len(siege_tactics)


def search(query:str, k: int = 5, collection: str = COLLECTION):
    db_instance = get_vector_store(collection=collection)

    results = db_instance.similarity_search_with_score(query, k)
    return [
        {
            "text": result[0].page_content,
            "metadata": result[0].metadata,
            "score": result[1]
        }
        for result in results
    ]

def noscore_search(query: str, k: int=1, collection: str=COLLECTION):
    db_instance = get_vector_store(collection)

    results = db_instance.similarity_search(query, k)
    return [{
        "text": result.page_content,
        "metadata": result.metadata
        }
        for result in results
    ]