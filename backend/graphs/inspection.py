from backend.graphs.nta_graph import graph


def visualize_graph():
    print(graph.get_graph().draw_mermaid())


def inspect_state(config):
    print(graph.get_state(config).values)


def inspect_history(config):

    for snapshot in graph.get_state_history(config):
        print(snapshot.values)