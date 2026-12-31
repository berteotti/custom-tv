from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from helper_build import build_directory, helper_files


NET31 = "Microsoft.NETCore.App 3.1.3 [/usr/share/dotnet/shared/Microsoft.NETCore.App]"
NET60 = "Microsoft.NETCore.App 6.0.9 [/usr/share/dotnet/shared/Microsoft.NETCore.App]"


class HelperBuildTest(unittest.TestCase):
    def test_runtime_list(self):
        for listing, expected in [(NET31, "out31"), (NET60, "out"), (NET31 + "\n" + NET60, "out")]:
            with self.subTest(listing=listing):
                self.assertEqual(build_directory(listing + "\n[exit:0]\n"), expected)

    def test_custom_host(self):
        for version, expected in [("6.0.9", "out"), ("3.1.3", "out31")]:
            output = ("Unknown option --list-runtimes.\n"
                      f"/usr/share/dotnet/shared/Microsoft.NETCore.App/{version}\n[exit:0]\n")
            self.assertEqual(build_directory(output), expected)

    def test_no_guess_on_failure(self):
        for output in ["", NET60, NET31 + "\n[exit:1]", "/tmp/6.0.9\n[exit:0]",
                       "Microsoft.NETCore.App 5.0.1 [path]\n[exit:0]", "\n[exit:0]"]:
            with self.subTest(output=output), self.assertRaises(RuntimeError):
                build_directory(output)

    def test_incomplete_build_never_falls_back_to_other_runtime(self):
        with TemporaryDirectory() as tmp:
            project = Path(tmp)
            for directory in ("out", "out31"):
                (project / directory).mkdir()
                for suffix in (".dll", ".deps.json", ".runtimeconfig.json"):
                    (project / directory / ("HomeRouting" + suffix)).touch()
            files = helper_files(project, "HomeRouting", NET31 + "\n[exit:0]")
            self.assertEqual(len(files), 3)
            self.assertTrue(all(path.parent == project / "out31" for path in files))
            files[-1].unlink()
            with self.assertRaisesRegex(RuntimeError, "runtimeconfig"):
                helper_files(project, "HomeRouting", NET31 + "\n[exit:0]")
