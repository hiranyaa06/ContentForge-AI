def format_content(content: str, content_type: str) -> str:
    """Formats generated content into a clean response."""

    return f"{content_type.upper()}\n\n{content.strip()}"