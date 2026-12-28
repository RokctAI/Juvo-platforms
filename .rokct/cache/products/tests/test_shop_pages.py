# Copyright (c) 2026 ROKCT INTELLIGENCE (PTY) LTD
#
# This program is free software: you can redistribute it and/or modify
# it under the terms of the GNU Affero General Public License as published
# by the Free Software Foundation, version 3.
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
# GNU Affero General Public License for more details.
#
# You should have received a copy of the GNU Affero General Public License
# along with this program. If not, see <https://www.gnu.org/licenses/>.

"""The shop's product, category and till pages read the server's answers (agent queue item 701), run by node.

    python3 -m unittest discover -s products/nextjs/tests -v
"""

import os
import shutil
import subprocess
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.join(HERE, "..", "..", "..")
ACTIONS = ("products/nextjs/templates/app/actions/products/products.ts", "products/nextjs/templates/app/actions/products/categories.ts",
           "orders/nextjs/templates/app/actions/orders/admin/pos.ts")
STUB = "export const calls: any[] = [];\nexport const answers: any = {};\n" \
       "export async function paasCall(cmd: string, args?: any) { calls.push([cmd, args]); return answers[cmd]; }\n" \
       "export function revalidatePath() {}\n"


class ShopPages(unittest.TestCase):
    def test_the_actions_under_node(self):
        node = shutil.which("node")
        self.assertIsNotNone(node, "node (22.6+) is needed")
        with tempfile.TemporaryDirectory() as tmp:
            with open(os.path.join(tmp, "stub.ts"), "w") as f:
                f.write(STUB)
            for path in ACTIONS:
                with open(os.path.join(REPO, path)) as f:
                    source = f.read()
                for module in ("@/app/services/base/platform-gateway", "next/cache"):
                    self.assertIn('"%s"' % module, source)
                    source = source.replace('"%s"' % module, '"./stub.ts"')
                with open(os.path.join(tmp, os.path.basename(path)), "w") as f:
                    f.write(source)
            shutil.copy(os.path.join(HERE, "shop-pages.test.mts"), tmp)
            run = subprocess.run([node, "--experimental-strip-types", "--no-warnings", "--test", "shop-pages.test.mts"],
                                 capture_output=True, text=True, timeout=120, cwd=tmp)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("# pass 4", run.stdout)

    def test_the_till_adds_no_tax_of_its_own(self):
        with open(os.path.join(REPO, "orders/nextjs/templates/app/manager/pos/page.tsx")) as f:
            self.assertNotRegex(f.read(), r"(?i)\btax\b|\* 0\.1|>\$\{")


if __name__ == "__main__":
    unittest.main()
