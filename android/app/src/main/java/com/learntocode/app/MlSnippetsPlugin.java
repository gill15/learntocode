package com.learntocode.app;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "MlSnippets")
public class MlSnippetsPlugin extends Plugin {

    @PluginMethod
    public void generateSnippet(PluginCall call) {
        String topic = call.getString("topic", "loop");
        String seed = call.getString("seed", "0");
        String code = SnippetTemplates.pythonForTopic(topic, seed);
        JSObject out = new JSObject();
        out.put("code", code);
        out.put("source", "android-template");
        call.resolve(out);
    }
}
