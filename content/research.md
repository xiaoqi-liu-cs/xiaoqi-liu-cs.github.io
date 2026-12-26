I work on system security, mainly on trusted execution environments and oblivious algorithms. My research is about **how to compute on a machine that we do not trust, without letting it learn our data**. This is what I work on now, and what I want to keep working on after my Ph.D.

## The last missing piece of cloud security

We use the cloud every day, and much of our data there is already well protected. Stored data (*data at rest*) is protected by encryption, and data sent over the network (*data in transit*) is protected by protocols such as TLS. However, an ordinary program must decrypt the data before it can compute on it (*data in use*), and during the computation anyone with root access to the server can read it.

For example, a hospital may analyze patient records in the cloud, and many of us ask AI assistants private questions. The cloud provider or the AI company may promise not to look at this data, but in principle an employee with root access can watch the computation and read the records or the prompts.

*Trusted execution environments* (TEEs), such as Intel SGX and TDX, use hardware to protect data in use. The data inside a TEE stays encrypted in memory and is decrypted only inside the processor, so even an attacker with root access cannot read it.

![Encryption and TLS protect data that is stored or sent. TEEs protect data while a program computes on it.](/research/cloud.svg)

## Why TEEs are not enough

A TEE hides the data, but it does not hide how the program behaves. The attacker can still observe which memory addresses the program accesses, how much network traffic it sends, and how long it runs. These *side channels* can still reveal the data, and some of them do not even need root access. For example, another program on the same machine can learn about the memory accesses through the shared cache.

Consider a hospital that uses a TEE to count how many patients have each disease. For each patient, the program adds 1 to the counter of the disease. The attacker cannot read the records or the counters, but it sees which counter is accessed. On the left side of the figure below, the program accesses the same counter for patients 1 and 3, so they have the same disease. If the attacker knows the disease of patient 1, it also learns the disease of patient 3.

![Each column is the counter of one disease. A blue box means that the program accesses this counter for this patient.](/research/oblivious.svg)

## Oblivious algorithms

An *oblivious algorithm* accesses memory in a way that does not depend on the data. On the right side of the figure above, the oblivious program accesses all three counters for each patient, and adds 1 to the correct counter and 0 to the other two. The attacker sees the same accesses for any four patients, so it learns nothing about their diseases. We can prove this guarantee, and it holds no matter how the attacker observes the accesses.

However, this protection is expensive. With three counters, the oblivious program makes three times as many accesses as the ordinary one, and with one million counters it makes one million times as many. The goal of my research is to make this cost low enough for practical use. I design efficient oblivious algorithms, prove their security, and build systems that run them on large datasets.

## Published project: Rya {#rya}

My first published project in this direction is about data analytics in the cloud. Frameworks such as Apache Spark analyze large datasets on many machines, and they send all records with the same key to the same machine (a *reducer*). The network traffic can then reveal how often a key appears, even if all records are encrypted.

[Rya](https://arxiv.org/abs/2612.29679) (VLDB 2027) is our framework that protects such jobs against an attacker who observes the network traffic, the memory access patterns, and the execution time. It works in three steps:

1. The *mappers* read the input and send each record to a random *weaver*.
2. The weavers count how often each key appears (a *histogram*).
3. The weavers use the histogram to assign each key to one reducer, and add dummy records so that every reducer receives the same number of records.

![The three steps of Rya with three mappers (M), weavers (W), and reducers (R). (2, 3) is a record with key 2 and value 3. Every reducer receives four records, and the red ones are dummies.](/papers/rya.png "/papers/rya-phone.png")

The algorithms in these steps are *doubly oblivious*: they stay oblivious even if the attacker observes the memory accesses inside the TEE. Rya scales to 1 billion records with a 1.3–2.6× overhead over an insecure baseline, and it is up to 4.3× faster than OPAQUE, which provides similar security guarantees.

[Paper](https://arxiv.org/abs/2612.29679) · [Code](https://github.com/xiaoqi-liu-cs/Rya) · [Artifact](https://zenodo.org/records/25337610)
