import base64
import hashlib
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from save_backup import save_backup


class BackupTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dest = Path(tmp.name) / "backup.tgz"
        self.data = b"example archive" * 20
        self.sha = hashlib.sha256(self.data).hexdigest()
        self.result = dict(exit_code=0, timed_out=False, stderr="",
                           stdout=base64.encodebytes(self.data).decode("ascii"))

    def test_verified_private_copy(self):
        save_backup({"commands": [self.result]}, self.sha, self.dest)
        self.assertEqual(self.dest.read_bytes(), self.data)
        self.assertEqual(self.dest.stat().st_mode & 0o077, 0)
        self.assertEqual(list(self.dest.parent.iterdir()), [self.dest])

    def test_existing_backup_is_never_replaced(self):
        self.dest.write_bytes(b"previous")
        with self.assertRaises(FileExistsError):
            save_backup({"commands": [self.result]}, self.sha, self.dest)
        self.assertEqual(self.dest.read_bytes(), b"previous")
        self.assertEqual(list(self.dest.parent.iterdir()), [self.dest])

    def test_bad_command_or_encoding_leaves_no_file(self):
        for change in [dict(exit_code=1), dict(timed_out=True), dict(stderr="truncated"),
                       dict(stdout=""), dict(stdout="!" + self.result["stdout"])]:
            with self.subTest(change=change), self.assertRaises(ValueError):
                save_backup({"commands": [self.result | change]}, self.sha, self.dest)
            self.assertFalse(self.dest.exists())

    def test_valid_base64_cut_at_output_limit_is_rejected(self):
        data = b"x" * 900000
        self.result["stdout"] = base64.b64encode(data).decode("ascii")[:1024 * 1024]
        with self.assertRaisesRegex(ValueError, "SHA-256"):
            save_backup({"commands": [self.result]}, hashlib.sha256(data).hexdigest(), self.dest)
        self.assertFalse(self.dest.exists())

    def test_malformed_report_leaves_no_file(self):
        for report in [None, {}, {"commands": []}, {"commands": [self.result, self.result]}]:
            with self.subTest(report=report), self.assertRaises(ValueError):
                save_backup(report, self.sha, self.dest)
            self.assertFalse(self.dest.exists())
