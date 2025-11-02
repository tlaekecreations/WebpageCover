import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-primary">
      {/* Logo */}
      <div className="absolute top-8 right-8 z-20 bg-white/95 rounded-lg p-3 shadow-lg">
        <img src={logo} alt="Tlaeke Creations Logo" className="h-12 w-auto" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-8 text-6xl font-bold text-primary-foreground md:text-7xl lg:text-8xl">
          Coming Soon
        </h1>
        <Button 
          className="mb-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-colors text-xl md:text-2xl font-bold px-8 py-6"
          size="lg"
        >
          ndilekaluzukoconstruction.co.za
        </Button>
        <p className="max-w-md text-sm text-primary-foreground/90 md:text-base">
          Please note the above domain has been registered on behalf of a client.
        </p>
      </div>

      {/* Diagonal Accent Section */}
      <div className="absolute bottom-0 right-0 h-screen w-full">
        <div 
          className="h-full w-full bg-secondary"
          style={{
            clipPath: 'polygon(100% 0, 100% 100%, 50% 100%)',
          }}
        >
          <div className="flex h-full flex-col items-end justify-end p-8 md:p-12 lg:p-20">
            {/* Info Box */}
            <div className="mb-8 max-w-sm text-right">
              <h2 className="mb-3 text-lg font-semibold text-foreground md:text-xl">
                When will the site be ready?
              </h2>
              <p className="mb-6 text-sm text-muted-foreground md:text-base">
                We're not quite sure but they're probably working on it. We suggest contacting them directly to find out.
              </p>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary-dark transition-colors"
                size="lg"
              >
                Call 061 587 5548
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
