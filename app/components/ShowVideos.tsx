type ShowVideoProps = {
  videoLink: string; // Path to the video, e.g. "/video/englishIntro.mp4"
};
// video/englishIntro.mp4

export default function ShowVideo({ videoLink }: ShowVideoProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100">
      <div className="w-full max-w-3xl aspect-video bg-black rounded-lg overflow-hidden">
        <video
          controls
          playsInline
          className="w-full h-full object-contain bg-black"
        >
          <source src={videoLink} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </main>
  );
}
