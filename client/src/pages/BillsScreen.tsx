import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const billsData = [
  {
    id: 1,
    icon: "/figmaAssets/container-2.svg",
    title: "Rent",
    subtitle: "Upcoming bill • 1",
    amount: "$1200",
    bgColor: "bg-[#e9d4ff]",
  },
  {
    id: 2,
    icon: "/figmaAssets/container.svg",
    title: "Utilities",
    subtitle: "Upcoming bill • 2",
    amount: "$7.55",
    bgColor: "bg-[#e9d4ff]",
  },
  {
    id: 4,
    icon: null,
    iconLetter: "N",
    iconBg: "bg-[#fb2c36]",
    title: "Netflix",
    subtitle: "Upcoming bill • 3",
    amount: "$15.99",
    bgColor: "bg-[#e9d4ff]",
  },
];

const navigationItems = [
  {
    icon: "/figmaAssets/icon-3.svg",
    label: "Home",
    active: false,
    color: "text-[#99a1ae]",
  },
  {
    icon: "/figmaAssets/icon.svg",
    label: "Bills",
    active: true,
    color: "text-[#ac46ff]",
  },
  {
    icon: "/figmaAssets/icon-1.svg",
    label: "Learn",
    active: false,
    color: "text-[#99a1ae]",
  },
  {
    icon: "/figmaAssets/icon-4.svg",
    label: "Settings",
    active: false,
    color: "text-[#99a1ae]",
  },
];

export const BillsScreen = (): JSX.Element => {
  return (
    <div className="flex flex-col min-h-screen items-start bg-white max-w-[390px] mx-auto">
      <header className="flex w-full h-10 items-center justify-between px-6 py-0">
        <time className="[font-family:'Inter',Helvetica] font-normal text-neutral-950 text-sm tracking-[-0.15px] leading-5">
          9:31
        </time>
        <img
          className="w-[46px] h-[17px]"
          alt="Right icons"
          src="/figmaAssets/right-icons.png"
        />
      </header>

      <main className="flex flex-col w-full items-start flex-1 grow">
        <div className="flex flex-col items-center justify-end gap-6 px-6 py-0 w-full">
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-neutral-950 text-3xl tracking-[0.40px] leading-9 w-full">
            Upcoming bills
          </h1>

          <div className="flex flex-col items-start gap-3 w-full">
            {billsData.map((bill) => (
              <Card
                key={bill.id}
                className={`w-full ${bill.bgColor} border-0 rounded-2xl`}
              >
                <CardContent className="flex h-20 items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    {bill.icon ? (
                      <img
                        className="w-12 h-12"
                        alt={`${bill.title} icon`}
                        src={bill.icon}
                      />
                    ) : (
                      <div
                        className={`flex w-12 h-12 items-center justify-center ${bill.iconBg} rounded-[14px]`}
                      >
                        <span className="[font-family:'Inter',Helvetica] font-bold text-white text-xl text-center tracking-[-0.45px] leading-7">
                          {bill.iconLetter}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col">
                      <h3 className="[font-family:'Inter',Helvetica] font-normal text-neutral-950 text-lg tracking-[-0.44px] leading-7">
                        {bill.title}
                      </h3>
                      <p className="[font-family:'Inter',Helvetica] font-medium text-[#354152] text-sm tracking-[-0.15px] leading-5">
                        {bill.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="[font-family:'Inter',Helvetica] font-bold text-neutral-950 text-xl text-center tracking-[-0.45px] leading-7">
                    {bill.amount}
                  </span>
                </CardContent>
              </Card>
            ))}

            <div className="flex w-full gap-3">
              <Card className="flex-1 border-0 rounded-2xl bg-[linear-gradient(90deg,rgba(252,206,232,1)_0%,rgba(255,214,167,1)_100%)]">
                <CardContent className="flex items-start gap-2.5 p-4">
                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2">
                      <img
                        className="w-5 h-5"
                        alt="Credit card icon"
                        src="/figmaAssets/icon-5.svg"
                      />
                      <h3 className="[font-family:'Inter',Helvetica] font-normal text-neutral-950 text-lg tracking-[-0.44px] leading-7">
                        Credit Card
                      </h3>
                    </div>
                    <p className="[font-family:'Inter',Helvetica] font-normal text-[#354152] text-sm tracking-[-0.15px] leading-5">
                      Overdue? Let's sort it.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Button className="h-auto bg-[#4a5565] hover:bg-[#4a5565]/90 rounded-[14px] px-3 py-[18px]">
                <span className="[font-family:'Inter',Helvetica] font-bold text-white text-base text-center tracking-[-0.31px] leading-6">
                  Mark as Paid
                </span>
              </Button>
            </div>

            <Card className="w-full bg-green-100 border-0 rounded-2xl">
              <CardContent className="flex h-[100px] items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <img
                    className="w-[39.77px] h-12"
                    alt="Add bill icon"
                    src="/figmaAssets/container-1.svg"
                  />
                  <div className="flex flex-col">
                    <h3 className="[font-family:'Inter',Helvetica] font-normal text-neutral-950 text-lg tracking-[-0.44px] leading-7">
                      Add Bill
                    </h3>
                    <p className="[font-family:'Inter',Helvetica] font-medium text-[#354152] text-sm tracking-[-0.15px] leading-5">
                      Add a bill and your get ahead.
                    </p>
                  </div>
                </div>
                <img
                  className="w-[20.08px] h-6"
                  alt="Arrow icon"
                  src="/figmaAssets/icon-2.svg"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <nav className="flex w-full h-[85px] items-center justify-between px-[27.43px] py-0 bg-white border-t border-border">
        {navigationItems.map((item, index) => (
          <button key={index} className="flex flex-col items-center gap-1 py-2">
            <img
              className="w-6 h-6"
              alt={`${item.label} icon`}
              src={item.icon}
            />
            <span
              className={`[font-family:'Inter',Helvetica] font-medium text-xs text-center tracking-[0] leading-4 ${item.color}`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};
