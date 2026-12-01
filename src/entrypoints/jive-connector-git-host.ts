import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-connector/tools/resource-cli/public/cli.ts";
import { version } from "../../package.json";
import { gitHost } from "../internal/public/git-host";

runResourceCli({ abstract: providerAbstract({ provider: gitHost, exportName: "gitHost", componentApiType: "GitHostComponentApi" }), version });
