from google.adk.agents import Agent


from .sub_agents.blog_agent import blog_agent
from .sub_agents.social_agent import social_agent
from .sub_agents.email_agent import email_agent
from .sub_agents.video_agent import video_agent


AGENTS = {
    "blog": blog_agent,
    "social": social_agent,
    "email": email_agent,
    "video": video_agent,
}


def get_agent_names(selected_types):
    """
    Convert frontend selections into specialist agent names.
    """

    agents = []

    if "blog" in selected_types:
        agents.append("blog_agent")

    if "social" in selected_types:
        agents.append("social_agent")

    if "email" in selected_types:
        agents.append("email_agent")

    if "video" in selected_types:
        agents.append("video_agent")

    return agents