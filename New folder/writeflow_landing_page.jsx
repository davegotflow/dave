<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>WriteFlow</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-br from-[#020617] via-[#071a2f] to-[#020617] text-white">

  <!-- HEADER -->
  <header class="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/80 backdrop-blur">
    <div class="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
      <div class="flex items-center gap-3">
        <img src="logo.png" class="h-10 w-10 rounded-xl" />
        <div>
          <div class="text-lg font-semibold text-cyan-300">WriteFlow</div>
          <div class="text-xs text-zinc-400">Write smarter. Edit better.</div>
        </div>
      </div>
      <a href="#pricing" class="bg-cyan-400 text-black px-4 py-2 rounded-xl font-semibold">Subscribe</a>
    </div>
  </header>

  <!-- HERO -->
  <section class="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
    <div>
      <h1 class="text-4xl md:text-6xl font-bold">Write and edit text faster with <span class="text-cyan-300">WriteFlow</span></h1>
      <p class="mt-6 text-zinc-300">Create, refine, and perfect your text effortlessly.</p>
      <div class="mt-6 flex gap-4">
        <a href="#pricing" class="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold">Get Started</a>
        <a href="#features" class="border border-cyan-400 px-6 py-3 rounded-xl">Features</a>
      </div>
    </div>

    <div class="bg-[#020617] border border-cyan-400/20 rounded-2xl p-6">
      <p class="text-zinc-400">write me a bio</p>
      <p class="mt-4 text-white bg-cyan-400/10 p-4 rounded-xl">WriteFlow helps users create polished, professional text easily.</p>
    </div>
  </section>

  <!-- FEATURES -->
  <section id="features" class="max-w-6xl mx-auto px-6 py-20">
    <h2 class="text-3xl text-cyan-300 font-bold">Features</h2>
    <div class="grid md:grid-cols-3 gap-6 mt-10">
      <div class="p-6 border border-cyan-400/20 rounded-xl">✍️ Write from scratch</div>
      <div class="p-6 border border-cyan-400/20 rounded-xl">✨ Edit with ease</div>
      <div class="p-6 border border-cyan-400/20 rounded-xl">⚡ Fast and simple</div>
    </div>
  </section>

  <!-- PRICING -->
  <section id="pricing" class="max-w-6xl mx-auto px-6 py-20">
    <h2 class="text-3xl text-center text-cyan-300 font-bold">Pricing</h2>

    <div class="grid md:grid-cols-2 gap-6 mt-10">
      <div class="border border-white/10 p-6 rounded-xl">
        <h3>Free</h3>
        <p class="text-2xl mt-2">GHS 0</p>
        <a href="#" class="block mt-4 border py-2 text-center rounded-xl">Start Free</a>
      </div>

      <div class="border border-cyan-400 p-6 rounded-xl bg-cyan-400/10">
        <h3>Full Orbit</h3>
        <p class="text-2xl mt-2">GHS 20 / year</p>
        <a href="https://paystack.com/pay/YOUR_WRITEFLOW_PLAN" class="block mt-4 bg-cyan-400 text-black py-2 text-center rounded-xl font-semibold">Pay & Subscribe</a>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="text-center py-6 text-zinc-400 border-t border-white/10">
    © 2026 WriteFlow
  </footer>

</body>
</html>
