package com.learntocode.app;

/**
 * Offline snippet templates (same family as web). Replace with TFLite / MediaPipe output when you wire a model.
 */
public final class SnippetTemplates {

    private SnippetTemplates() {}

    private static int hash(String s) {
        int h = 0;
        for (int i = 0; i < s.length(); i++) {
            h = (31 * h + s.charAt(i)) | 0;
        }
        h = Math.abs(h);
        return h == 0 ? 1 : h;
    }

    private static int pickInt(String seed, int min, int maxExclusive) {
        int h = hash(seed);
        int span = maxExclusive - min;
        return min + (h % span);
    }

    public static String pythonForTopic(String topic, String seed) {
        String s = topic + "|" + seed;
        switch (topic) {
            case "loop": {
                int n = pickInt(s, 4, 9);
                int a = pickInt(s + "a", 2, 6);
                return "n = " + n + "\n"
                        + "total = 0\n"
                        + "for i in range(1, n + 1):\n"
                        + "    total += i\n"
                        + "bonus = " + a + "\n"
                        + "result = total + bonus\n"
                        + "print(result)";
            }
            case "branch": {
                int x = pickInt(s, 5, 20);
                return "x = " + x + "\n"
                        + "limit = 10\n"
                        + "if x > limit:\n"
                        + "    label = \"big\"\n"
                        + "else:\n"
                        + "    label = \"small\"\n"
                        + "print(label, x)";
            }
            case "function": {
                int k = pickInt(s, 2, 5);
                return "def scale(value, k=" + k + "):\n"
                        + "    return value * k\n"
                        + "base = 4\n"
                        + "out = scale(base)\n"
                        + "print(out)";
            }
            case "list":
                return "words = [\"python\", \"code\", \"learn\"]\n"
                        + "out = []\n"
                        + "for w in words:\n"
                        + "    out.append(w.upper())\n"
                        + "joined = \"-\".join(out)\n"
                        + "print(joined)";
            case "dict":
                return "text = \"a b a c b\"\n"
                        + "counts = {}\n"
                        + "for w in text.split():\n"
                        + "    counts[w] = counts.get(w, 0) + 1\n"
                        + "print(len(counts))\n"
                        + "print(counts)";
            default:
                return pythonForTopic("loop", seed);
        }
    }
}
