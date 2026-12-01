import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-resource";
import { version } from "../../package.json";
import { gitHost } from "../internal/public/git-host";

runResourceCli({ abstract: providerAbstract({ provider: gitHost, exportName: "gitHost", componentApiType: "GitHostComponentApi" }), version });
