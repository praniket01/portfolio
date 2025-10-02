export default function Home() {
  return (
    <section className="flex items-center justify-center min-h-screen px-2 transition-colors">
      <div className="max-w-3xl text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Hello World 👋
        </h1>

        <p className="text-lg md:text-xl leading-relaxed text-justify ">
          I am a <span className="font-semibold">Software Developer</span> with a passion for building scalable and efficient web and mobile applications. I specialize in <span className="font-medium">Web Development</span> and <span className="font-medium">Application Development</span>, and I thrive on creating seamless user experiences combined with clean, maintainable code.
        </p>

        <p className="text-lg md:text-xl leading-relaxed text-justify ">
          Problem-solving is at the core of my development philosophy. I have actively honed my skills by solving over <span className="font-semibold text-green-600">100+ LeetCode challenges</span>, strengthening my fundamentals in <span className="font-medium">Data Structures and Algorithms</span> to write optimized, high-performance code.
        </p>

        <p className="text-lg md:text-xl leading-relaxed text-justify ">
          Outside of programming, I enjoy exploring creative pursuits, watching movies, and discovering new interests. I strive to bring the same creativity and dedication from my personal hobbies into every project I work on.
        </p>

        <p className="text-lg md:text-xl leading-relaxed text-justify ">
          I am actively looking for opportunities to contribute to challenging projects where I can grow as a developer and deliver meaningful impact.
        </p>
      </div>
    </section>
  );
}
