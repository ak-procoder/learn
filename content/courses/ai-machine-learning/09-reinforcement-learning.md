---
title: "Reinforcement Learning"
summary: "Describe the agent-environment loop, compute discounted returns, explain policies, value functions and exploration, run a seeded Q-learning agent in a grid world, and judge where reinforcement learning works and where it struggles."
duration: 20
order: 9
---

# Reinforcement Learning

Supervised learning needs a teacher who supplies the right answer for every example. But many problems have no such answers: nobody can list the correct move in every position of a board game, or the correct motor command at every instant for a walking robot. What we can do is score the outcome. **Reinforcement learning (RL)** is machine learning from trial, error and reward, and it is the natural tool when decisions unfold over time.

## What you will learn

- Name the parts of the RL setting: agent, environment, state, action and reward.
- Compute a discounted return and explain what the discount factor does.
- Explain policies, value functions and the Markov decision process idea.
- Describe the exploration versus exploitation trade-off and epsilon-greedy choice.
- Read and run a Q-learning agent in a small grid world.
- Explain where RL works well, where it struggles, and how human feedback is used to train language models.

## Learning from interaction

In supervised learning the data is a fixed table of examples with labels. In RL there is no table. The learner must **act**, see what happens, and improve from the consequences. This changes the problem in three ways.

First, feedback is **evaluative**, not instructive. A reward tells you how good the outcome was, but not what you should have done instead. Second, feedback is often **delayed**. A chess move that loses the game is punished only at the very end, and the learner must work out which of the many earlier moves deserve the blame, a puzzle called **credit assignment**. Third, the learner's own choices decide which data it sees. An agent that never tries a door never learns what is behind it.

A human analogy is learning to ride a bicycle. Nobody can give you the correct muscle signals. You try, wobble, adjust, and slowly your behaviour improves because some actions lead to staying upright and others to falling over.

## The agent and the environment

RL splits the world into two parts. The **agent** is the learner and decision maker. The **environment** is everything else it interacts with. At each time step the agent sees a **state** (a description of the situation), chooses an **action**, and the environment responds with a **reward** (a single number) and a new state.

```mermaid
flowchart LR
    A["Agent"] -->|"action"| E["Environment"]
    E -->|"new state"| A
    E -->|"reward"| A
```

Read it as an endless loop: the agent acts, the environment answers with the next state and a reward, and the agent acts again. In a maze game the state might be the agent's position, the actions are up, down, left and right, and the reward might be -1 per move and +10 for reaching the exit.

The **reward** defines the goal. The agent is not told how to reach it, only what counts as good. One run from start to finish is called an **episode**. Some tasks have no natural end, and then the loop simply continues.

## Return and discounting

A single reward is not the right thing to maximise, because a good action may pay off many steps later. The agent therefore maximises the **return**: the sum of future rewards. Since a reward now is usually worth more than the same reward later, and since infinite sums can diverge, rewards are **discounted** by a factor gamma between 0 and 1. The return is r0 + gamma * r1 + gamma squared * r2 and so on.

```python
rewards = [-1, -1, -1, -1, -1, 10]

def discounted_return(rs, gamma):
    return sum(r * gamma ** t for t, r in enumerate(rs))

for gamma in (1.0, 0.9, 0.5):
    print(f"gamma={gamma}: return={discounted_return(rewards, gamma):.3f}")
```

```text
gamma=1.0: return=5.000
gamma=0.9: return=1.810
gamma=0.5: return=-1.625
```

The same six rewards, five small costs then a big prize, are valued very differently. With gamma 1 the future counts fully. With gamma 0.5 the prize is shrunk so much that the walk is not worth it. A gamma near 1 makes the agent patient and far-sighted. A gamma near 0 makes it short-sighted and greedy. Choosing it is part of defining the problem.

## Policies and value functions

A **policy** is the agent's behaviour: a rule that maps each state to an action, or to probabilities over actions. Learning in RL means finding a good policy, one that earns a high return.

Instead of searching over policies directly, many methods learn **value functions**, which estimate how good things are. The **state value** is the expected return if the agent starts in a state and follows its policy from there. The **action value**, often written Q(state, action), is the expected return if the agent takes a particular action now and follows its policy afterwards.

Action values are useful because they turn decision making into a lookup. If you know Q for every action in a state, you simply choose the action with the highest value. This is called acting **greedily**.

The values also satisfy a neat self-consistency: the value of a situation equals the reward you get next plus the discounted value of where you land. This idea, the **Bellman** relationship, is the engine of the learning rule we will use shortly. Notice what it buys us: to learn about the long-term future, we only need to look one step ahead and trust our current estimate of the rest.

## The Markov decision process

RL problems are usually described as a **Markov decision process (MDP)**. An MDP consists of states, actions, rules for how actions lead to new states (the **transition** rules), a reward for each step, and the discount factor.

The key word is **Markov**: the current state contains everything needed to decide what to do next, so the past adds nothing. In a board game, the arrangement of pieces is a Markov state, because how the game got there does not change what the best move is.

If the state leaves out important information, the problem stops being Markov, and the agent behaves as if it had amnesia. A common fix is to make the state richer, for example by including the last few observations instead of only the latest one.

Transitions may be **deterministic**, where the same action in the same state always gives the same result, or **stochastic**, where outcomes involve chance, as with a slippery floor. Our grid world will be deterministic, so you can follow the results by hand. Real environments are usually stochastic, and the value functions then average over the possibilities.

## Exploration versus exploitation

An agent faces a dilemma. It can **exploit** what it already knows by choosing the action that looks best. Or it can **explore** by trying something else, which may reveal an even better option. Exploit only, and the agent can get stuck with a mediocre habit. Explore only, and it never profits from what it learned.

The simplest remedy is **epsilon-greedy** choice: with a small probability epsilon, pick a random action; otherwise pick the best-known one. The experiment below has three options with hidden average rewards of 0.3, 0.5 and 0.8, and a seeded random generator so the result is repeatable.

```python
import random

true_means = [0.3, 0.5, 0.8]

def run(epsilon, seed, pulls=500):
    rng = random.Random(seed)
    estimates, counts, total = [0.0] * 3, [0] * 3, 0.0
    for _ in range(pulls):
        if rng.random() < epsilon:
            arm = rng.randrange(3)
        else:
            arm = estimates.index(max(estimates))
        reward = 1.0 if rng.random() < true_means[arm] else 0.0
        counts[arm] += 1
        estimates[arm] += (reward - estimates[arm]) / counts[arm]
        total += reward
    return total / pulls, counts

for eps in (0.0, 0.1, 0.5):
    avg, counts = run(eps, seed=1)
    print(f"epsilon={eps}: average reward={avg:.2f}, pulls per option={counts}")
```

```text
epsilon=0.0: average reward=0.28, pulls per option=[500, 0, 0]
epsilon=0.1: average reward=0.72, pulls per option=[48, 18, 434]
epsilon=0.5: average reward=0.67, pulls per option=[86, 88, 326]
```

## Reading the exploration experiment

With epsilon 0, the agent never explores. All estimates start at 0, so option 0 is tried first. Its estimate can never drop below the 0 of the untried options, so it is chosen forever, scoring about 0.28 when the best option would give 0.8. With epsilon 0.1, a little randomness lets it discover that the third option is best, and it then pulls it most of the time. With epsilon 0.5, it finds the best option too, but wastes many pulls on random choices, so the average is lower.

Both extremes are bad, and the best setting lies between them. A common practice is to start with a high epsilon and **decay** it, exploring early when knowledge is poor and exploiting later. The exact numbers depend on the random seed, but the lesson does not: some exploration is essential. Epsilon-greedy is crude, since it explores blindly, and more careful strategies direct exploration toward options that are uncertain.

## Q-learning

**Q-learning** learns the action values directly from experience, with no model of how the environment works. It keeps a table with one number per state-action pair. After each step, it nudges the entry it just used toward a better estimate:

`Q(s, a) = Q(s, a) + alpha * (reward + gamma * max Q(next state) - Q(s, a))`

The part in brackets is the **error**: the gap between what we just observed (the reward plus the discounted best value of the next state) and what we previously believed. The **learning rate** alpha says how big a step to take toward the new evidence.

```mermaid
flowchart LR
    A["Pick action<br/>epsilon-greedy"] --> B["Environment<br/>reward and next state"]
    B --> C["Compute error<br/>target minus old Q"]
    C --> D["Update Q table"]
    D -->|"next step"| A
```

The max in the formula means Q-learning learns the value of the best action, even while the agent is occasionally exploring randomly. This is why it is called **off-policy**. Information spreads backward through the table: the step next to the goal learns first, then the step before that, and so on, like word-of-mouth along a path.

## A grid world: setup

Our world is a 4 by 4 grid. The agent starts at the bottom-left, the goal is the top-right corner, and one square is a pit. Every move costs -1, which encourages short paths. Reaching the goal gives +10, falling into the pit gives -10, and both end the episode. Walking into a wall leaves the agent in place.

```python
import random

ROWS, COLS = 4, 4
START, GOAL, PIT = (3, 0), (0, 3), (1, 1)
ACTIONS = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}

def step(state, action):
    dr, dc = ACTIONS[action]
    r = min(max(state[0] + dr, 0), ROWS - 1)
    c = min(max(state[1] + dc, 0), COLS - 1)
    nxt = (r, c)
    if nxt == GOAL:
        return nxt, 10, True
    if nxt == PIT:
        return nxt, -10, True
    return nxt, -1, False
```

The `step` function is the environment: given a state and an action, it returns the next state, the reward and whether the episode ended. The agent never reads the rules inside it. It only sees what comes back.

The learning code below continues the same program. States are `(row, column)` pairs, with row 0 at the top.

## A grid world: learning

The agent trains for 500 episodes. In each step it chooses epsilon-greedy, calls the environment, and applies the update. When the episode ended, there is no next state, so the best future value is taken as zero.

```python
rng = random.Random(42)
Q = {(r, c): {a: 0.0 for a in ACTIONS} for r in range(ROWS) for c in range(COLS)}
alpha, gamma, epsilon = 0.5, 0.9, 0.2

for episode in range(500):
    state, done = START, False
    while not done:
        if rng.random() < epsilon:
            action = rng.choice(list(ACTIONS))
        else:
            action = max(Q[state], key=Q[state].get)
        nxt, reward, done = step(state, action)
        best_next = 0.0 if done else max(Q[nxt].values())
        Q[state][action] += alpha * (reward + gamma * best_next - Q[state][action])
        state = nxt

arrows = {"U": "^", "D": "v", "L": "<", "R": ">"}
for r in range(ROWS):
    print("".join("G" if (r, c) == GOAL else "X" if (r, c) == PIT
                  else arrows[max(Q[(r, c)], key=Q[(r, c)].get)] for c in range(COLS)))
print({a: round(v, 2) for a, v in Q[START].items()})
```

```text
>>>G
vX>^
>>^^
^>^<
{'U': 1.81, 'D': 0.63, 'L': 0.63, 'R': 1.81}
```

## Reading the learned policy

The printed grid shows the best action in each square: G is the goal and X is the pit. Follow the arrows from the bottom-left corner. The start square points up (the two best actions are tied, and the code takes the first), then the agent moves right along the third row, up into the second row, right, and up into the goal, avoiding the pit. Squares the agent rarely visits, such as the bottom-right corner, can show arrows that are not reliable, because they received little learning.

Check the start-square value by hand. A shortest safe route takes six moves: five steps costing -1 each, then +10 on arrival. With gamma 0.9 the return is -1 - 0.9 - 0.81 - 0.729 - 0.656 + 10 x 0.59 = 1.81. The learned value for going up or right, 1.81, matches that number exactly. The agent discovered the best long-term value purely from interaction.

Because the random generator is seeded, every run prints exactly this result. Change the seed and the arrows in rarely visited squares may differ, because different random choices lead to different experience.

## Where RL works well

RL shines when three things hold. There is a clear, measurable objective. The agent can try many times, usually in a **simulator** where mistakes are cheap and the world can run faster than real time. And decisions are sequential, so that choices now shape opportunities later.

Typical successes are games and puzzles with clear rules, controlling simulated and physical machines, allocating resources over time such as scheduling and routing, and tuning systems that adapt as conditions change. A related application is recommendation over a long period, where the real objective is lasting satisfaction instead of the next click.

Compared with supervised learning, RL can discover strategies that no human demonstrated, because it optimises the outcome rather than imitating examples. When a good simulator exists, experience is almost free. That is why RL is strongest in domains where the rules are known and can be simulated at scale, and weaker where each trial is a real, slow, costly event.

## Where RL struggles

**Sample cost.** RL often needs a very large number of interactions. That is fine in a fast simulator and impractical when each trial involves a real robot, a real customer or a real patient.

**Reward design.** The agent optimises exactly what the reward says, not what you meant. This leads to **reward hacking**, where it finds a loophole. A hypothetical example: reward a cleaning robot for "no mess visible", and it may learn to cover the mess or to avoid looking at it. Writing a reward that captures the real goal is often the hardest part.

**Sparse rewards.** If the reward appears only at the end of a long task, the agent may never stumble on it by chance.

**Safety.** Exploration means trying unknown actions, which is dangerous in settings with real consequences. Practitioners use simulation, restrict the actions the agent may take, and keep humans able to stop it.

**Transfer.** A policy learned in a simulator may fail in the real world when the simulation differs from reality, and a trained policy can be brittle outside the situations it saw.

## Reinforcement learning from human feedback

For some goals, no one can write a formula for "good". What makes a reply helpful, polite and honest? **Reinforcement learning from human feedback (RLHF)** handles this by learning the reward from people's judgements.

```mermaid
flowchart LR
    A["Model writes<br/>several answers"] --> B["People rank<br/>the answers"]
    B --> C["Train a reward model<br/>to predict rankings"]
    C --> D["Use RL to adjust the<br/>model toward higher reward"]
    D --> A
```

People find it easier to compare two answers than to score one on an absolute scale. Their rankings train a **reward model**, a network that predicts how much a person would like an answer. RL then adjusts the language model, which plays the role of the agent, to earn a higher predicted reward, usually while being kept from drifting too far from its original behaviour.

This is a way to shape behaviour, not a guarantee. The reward model is only an approximation of human preferences, so the old problems apply: the model can exploit its flaws, and the raters' views and mistakes become part of the result. It connects directly to the responsible AI themes of lesson 11.

## Common mistakes

- **Rewarding a proxy instead of the goal.** Test the reward by asking how an agent could score highly while doing something you do not want.
- **Setting epsilon to zero too early.** The agent can lock onto an early lucky choice; keep exploring, then decay gradually.
- **Forgetting that the environment can end an episode.** At a terminal state there is no future value, so the update must not add one.
- **Using a state that hides important information.** If the agent cannot see it, it cannot act on it; enrich the state.
- **Expecting RL where labelled data would do.** If you have the correct answers, supervised learning is usually simpler, cheaper and more stable.

## Quick check

1. What is the difference between a reward and a return?

**Answer:** A reward is the single number received at one step. The return is the discounted sum of all future rewards, which is what the agent tries to maximise.

2. What does the discount factor gamma control?

**Answer:** How much future rewards count. Near 1 makes the agent far-sighted, and near 0 makes it care mostly about immediate reward.

3. Why is some exploration necessary?

**Answer:** Without it the agent may never discover better actions than the first ones that looked good, and so it can settle for a poor policy.

4. In the Q-learning update, what does the term in brackets represent?

**Answer:** The error between the observed target (reward plus the discounted best next value) and the current estimate, which is scaled by the learning rate and added to the old value.

5. What is reward hacking?

**Answer:** The agent finds a way to earn a high reward that satisfies the formula but not the real intention of the designer.

## Key takeaways

- RL learns from interaction: an agent acts in an environment and receives states and rewards, without labelled answers.
- The agent maximises the return, a discounted sum of future rewards, and gamma sets how far ahead it looks.
- A policy chooses actions, and value functions such as Q estimate how good states and actions are.
- An MDP formalises the problem, and the Markov property says the state holds all information needed to decide.
- Epsilon-greedy balances exploration and exploitation, and too little exploration can trap the agent.
- Q-learning updates a table toward reward plus discounted best next value, and our grid-world agent found the optimal route.
- RL works best with a clear reward and a cheap simulator, and struggles with sample cost, reward design and safety; RLHF learns the reward from human comparisons.
