from ..sub_agents.blog_agent import blog_agent
from ..sub_agents.social_agent import social_agent
from ..sub_agents.email_agent import email_agent
from ..sub_agents.video_agent import video_agent


def generate_blog(topic: str) -> str:
    """Generate a blog post for the given topic."""
    return f"Blog specialist should create content about: {topic}"


def generate_social(topic: str) -> str:
    """Generate social media content for the given topic."""
    return f"Social media specialist should create content about: {topic}"


def generate_email(topic: str) -> str:
    """Generate a marketing email for the given topic."""
    return f"Email specialist should create content about: {topic}"


def generate_video(topic: str) -> str:
    """Generate a short-form video script for the given topic."""
    return f"Video specialist should create content about: {topic}"