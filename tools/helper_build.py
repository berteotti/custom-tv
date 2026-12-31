"""Select local settings helper files from a captured .NET runtime listing."""
import re


def build_directory(output):
    lines = output.strip().splitlines()
    if not lines or lines.pop() != "[exit:0]":
        raise RuntimeError("Could not verify the installed .NET runtime.")

    # The custom Tizen host returns a resolved path instead of a runtime list.
    has_31 = False
    for line in lines:
        match = re.fullmatch(
            r"Microsoft\.NETCore\.App (\d+)\.(\d+)\.\d+ \[.+\]", line
        ) or re.fullmatch(
            r"/usr/share/dotnet/shared/Microsoft\.NETCore\.App/(\d+)\.(\d+)\.\d+", line
        )
        if match:
            major, minor = map(int, match.groups())
            if major >= 6:
                return "out"
            if (major, minor) == (3, 1):
                has_31 = True
    if has_31:
        return "out31"
    raise RuntimeError("No supported .NET runtime found. Expected 3.1 or 6+.")


def helper_files(project, name, output):
    directory = project / build_directory(output)
    files = [directory / (name + suffix) for suffix in (".dll", ".deps.json", ".runtimeconfig.json")]
    for path in files:
        if not path.is_file():
            raise RuntimeError(f"Missing {path}. Run tools/build-helpers.sh first.")
    return files
