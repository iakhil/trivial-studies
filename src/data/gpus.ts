import type { JeopardyTopic } from "./jeopardyTopics";

export const gpusTopic: JeopardyTopic = {
  title: "GPUs",
  intro: "Study graphics processors, rendering techniques, GPU memory, major brands, and parallel computing.",
  groups: [
    {
      name: "GPU Basics",
      cards: [
        {
          prompt: "What does the abbreviation GPU stand for?",
          answer: "Graphics processing unit.",
        },
        {
          prompt: "What computing approach lets a GPU perform many calculations at the same time?",
          answer: "Parallel processing.",
        },
        {
          prompt: "What type of GPU is built into a processor and typically shares system memory with the CPU?",
          answer: "An integrated GPU.",
        },
        {
          prompt: "What type of GPU is separate from the CPU and typically has its own dedicated memory?",
          answer: "A discrete GPU.",
        },
        {
          prompt: "What does VRAM, a common term for graphics memory, stand for?",
          answer: "Video random-access memory.",
        },
      ],
    },
    {
      name: "Drawing The Scene",
      cards: [
        {
          prompt: "What three-sided shape is a fundamental building block of many 3D graphics meshes?",
          answer: "A triangle.",
        },
        {
          prompt: "What rendering process converts geometric primitives, such as triangles, into fragments for an image?",
          answer: "Rasterization.",
        },
        {
          prompt: "What is a GPU program that processes vertices or computes fragment colors commonly called?",
          answer: "A shader.",
        },
        {
          prompt: "What rendering technique traces rays through a scene to simulate effects such as reflections and shadows?",
          answer: "Ray tracing.",
        },
        {
          prompt: "What term describes an image applied to a 3D surface to add details such as wood grain or brickwork?",
          answer: "A texture.",
        },
      ],
    },
    {
      name: "Hardware And Memory",
      cards: [
        {
          prompt: "What expansion interface, abbreviated PCIe, commonly connects a desktop graphics card to the motherboard?",
          answer: "PCI Express (Peripheral Component Interconnect Express).",
        },
        {
          prompt: "What GPU memory specification describes the amount of data that can be transferred per second, often measured in GB/s?",
          answer: "Memory bandwidth.",
        },
        {
          prompt: "What metal cooling component draws heat away from a GPU and often uses fins to increase its surface area?",
          answer: "A heat sink.",
        },
        {
          prompt: "What does GDDR stand for in graphics memory names such as GDDR6?",
          answer: "Graphics Double Data Rate.",
        },
        {
          prompt: "What does HBM stand for in the stacked memory used by many high-performance GPUs?",
          answer: "High Bandwidth Memory.",
        },
      ],
    },
    {
      name: "Brands And APIs",
      cards: [
        {
          prompt: "Which company introduced the GeForce brand of graphics processors?",
          answer: "NVIDIA.",
        },
        {
          prompt: "Which company acquired ATI in 2006 and continued its Radeon graphics brand?",
          answer: "AMD (Advanced Micro Devices).",
        },
        {
          prompt: "Which chipmaker introduced the Arc graphics brand in 2021?",
          answer: "Intel.",
        },
        {
          prompt: "Which company develops Direct3D as part of its DirectX technology?",
          answer: "Microsoft.",
        },
        {
          prompt: "Which cross-platform graphics and compute API from the Khronos Group shares its name with the Roman god of fire, using a K?",
          answer: "Vulkan.",
        },
      ],
    },
    {
      name: "Beyond Graphics",
      cards: [
        {
          prompt: "What NVIDIA parallel computing platform lets developers use GPUs for general-purpose computation?",
          answer: "CUDA.",
        },
        {
          prompt: "In CUDA programming, what is a function launched to run across GPU threads called?",
          answer: "A kernel.",
        },
        {
          prompt: "What operation that multiplies two arrays of numbers arranged in rows and columns is central to GPU-accelerated neural networks?",
          answer: "Matrix multiplication.",
        },
        {
          prompt: "What does TFLOPS measure when describing a GPU's arithmetic throughput?",
          answer: "Trillions of floating-point operations per second.",
        },
        {
          prompt: "What does GPGPU stand for when GPUs are used for tasks such as scientific simulations?",
          answer: "General-purpose computing on graphics processing units.",
        },
      ],
    },
  ],
};
