import type { Question } from "@/lib/types";

export const quiz: Question[] = [
  {
    id: "devops-terraform-essentials-count-shift",
    lectures: [9],
    tags: ["terraform-essentials"],
    type: "number",
    prompt:
      "A config creates three subnets with `count = length(var.cidrs)`, where `var.cidrs = [\"10.0.1.0/24\", \"10.0.2.0/24\", \"10.0.3.0/24\"]` and `cidr_block = var.cidrs[count.index]`. You delete the middle CIDR from the list. A subnet's CIDR cannot change in place. How many of the three existing subnets does the next plan destroy (whether or not something is created in their place)? Whole number.",
    answer: 2,
    unit: "subnets",
    explanation:
      "Index 0 is unchanged. Index 1 now gets 10.0.3.0/24, which forces replacement, so it is destroyed and recreated. Index 2 no longer exists, so it is destroyed. With for_each keyed by CIDR or name, only the removed subnet would be destroyed.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-terraform-essentials-state-backend",
    lectures: [9],
    tags: ["terraform-essentials"],
    type: "mcq",
    prompt:
      "A five-person team on AWS is moving Terraform state off laptops. They want shared state, protection against concurrent applies, recovery from a corrupted state file, and no extra infrastructure to run. Terraform is 1.11 or later. Which setup fits best?",
    answer: "An S3 backend with bucket versioning, encryption and use_lockfile = true",
    options: [
      "An S3 backend with bucket versioning, encryption and use_lockfile = true",
      "Commit terraform.tfstate to the repo and require pull requests for every change",
      "An S3 backend plus a new DynamoDB table for locking",
      "Keep local state and serialize applies through a team chat channel",
    ],
    explanation:
      "S3-native locking gives shared, locked state with nothing else to run, and versioning lets you restore an earlier state. Git has no locking and would expose secrets held in state. DynamoDB locking still works but is deprecated, so a new setup should not adopt it. A chat convention is not a lock.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-terraform-essentials-drift-debug",
    lectures: [9],
    tags: ["terraform-essentials"],
    type: "scenario",
    prompt:
      "No one has changed the Terraform code in a week, but today's plan on main wants to remove an inbound rule for port 5432 from 0.0.0.0/0 on the database security group. CloudTrail shows an AuthorizeSecurityGroupIngress call from a human console session last night.",
    fields: [
      {
        label: "What is happening?",
        options: [
          "Drift: someone added the rule in the console, and Terraform proposes to restore the declared state",
          "State corruption: the lock file was left behind and Terraform lost track of the rule",
          "A provider upgrade changed how security group rules are diffed",
        ],
        answer: "Drift: someone added the rule in the console, and Terraform proposes to restore the declared state",
      },
      {
        label: "Best next step",
        options: [
          "Confirm with the person why they opened it, then apply to remove the public rule and give them a reviewed path for future changes",
          "Run terraform import on the rule so the public access becomes part of state",
          "Delete the state file so Terraform rebuilds it from the current cloud resources",
        ],
        answer: "Confirm with the person why they opened it, then apply to remove the public rule and give them a reviewed path for future changes",
      },
    ],
    explanation:
      "A console change that the code doesn't declare shows up as drift, and the plan reverts it. A database port open to the internet should be reverted, not adopted. Deleting state would make Terraform forget every resource it manages.",
    lessonAnchor: "failure-modes",
  },
  {
    id: "devops-terraform-essentials-plan-mechanics",
    lectures: [9],
    tags: ["terraform-essentials"],
    type: "multiple",
    prompt: "Which statements about Terraform state and plans are true? Select all that apply.",
    answers: [
      "State can hold secrets such as generated database passwords in plain text",
      "A plan compares the configuration with state refreshed from the real resources",
      "A failed apply leaves already-created resources in place rather than rolling them back",
    ],
    options: [
      "State can hold secrets such as generated database passwords in plain text",
      "A plan compares the configuration with state refreshed from the real resources",
      "A failed apply leaves already-created resources in place rather than rolling them back",
      "If state is lost, the next plan rediscovers existing resources from the cloud and adopts them",
      "Marking a variable sensitive keeps its value out of the state file",
    ],
    explanation:
      "State stores every attribute, secrets included, and plans diff config against refreshed state. Terraform does not roll back a partial apply. Lost state means Terraform no longer knows it owns anything, and sensitive only hides values in CLI output; they are still written to state.",
    lessonAnchor: "under-the-hood",
  },
  {
    id: "devops-terraform-essentials-ci-flow",
    lectures: [9],
    tags: ["terraform-essentials"],
    type: "order",
    prompt:
      "An interviewer asks how infrastructure changes reach prod in your team. Put the CI steps in order.",
    steps: [
      "Open a pull request with the .tf change",
      "CI runs fmt -check, validate and plan, and posts the plan on the PR",
      "A reviewer reads the plan, paying attention to any destroy or replace lines",
      "After merge, CI assumes an AWS role through OIDC and applies the saved plan to staging",
      "After an approval gate, CI plans and applies the same change to prod",
    ],
    explanation:
      "The plan is reviewed before merge, and CI applies with short-lived OIDC credentials, never from laptops. Staging goes first, and prod sits behind an approval so a bad change is caught where it is cheap.",
    lessonAnchor: "likely-follow-ups",
  },
];
