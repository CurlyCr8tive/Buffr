import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BottomNav } from "@/components/BottomNav";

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

export const BillsScreen = (): JSX.Element => {
  return (
    <div className="flex flex-col min-h-screen items-start bg-white max-w-[390px] mx-auto pb-20">
      <main className="flex flex-col w-full items-start flex-1 grow">
        <div className="flex flex-col items-center justify-end gap-6 px-6 py-4 w-full">
          <h1
            className="font-bold text-neutral-950 text-3xl tracking-[0.40px] leading-9 w-full"
            data-testid="text-bills-title"
          >
            Upcoming bills
          </h1>

          <div className="flex flex-col items-start gap-3 w-full">
            {billsData.map((bill) => (
              <Card
                key={bill.id}
                className={`w-full ${bill.bgColor} border-0 rounded-2xl`}
                data-testid={`card-bill-${bill.id}`}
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
                        <span className="font-bold text-white text-xl text-center tracking-[-0.45px] leading-7">
                          {bill.iconLetter}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col">
                      <h3 className="font-normal text-neutral-950 text-lg tracking-[-0.44px] leading-7">
                        {bill.title}
                      </h3>
                      <p className="font-medium text-[#354152] text-sm tracking-[-0.15px] leading-5">
                        {bill.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-neutral-950 text-xl text-center tracking-[-0.45px] leading-7">
                    {bill.amount}
                  </span>
                </CardContent>
              </Card>
            ))}

            <div className="flex w-full gap-3">
              <Card className="flex-1 border-0 rounded-2xl bg-[linear-gradient(90deg,rgba(252,206,232,1)_0%,rgba(255,214,167,1)_100%)]">
                <CardContent className="flex items-start gap-2.5 p-4">
                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <img
                        className="w-5 h-5"
                        alt="Credit card icon"
                        src="/figmaAssets/icon-5.svg"
                      />
                      <h3 className="font-normal text-neutral-950 text-lg tracking-[-0.44px] leading-7">
                        Credit Card
                      </h3>
                    </div>
                    <p className="font-normal text-[#354152] text-sm tracking-[-0.15px] leading-5">
                      Overdue? Let's sort it.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Button
                className="h-auto bg-[#4a5565] hover:bg-[#4a5565]/90 rounded-[14px] px-3 py-[18px]"
                data-testid="button-mark-paid"
              >
                <span className="font-bold text-white text-base text-center tracking-[-0.31px] leading-6">
                  Mark as Paid
                </span>
              </Button>
            </div>

            <Card
              className="w-full bg-green-100 border-0 rounded-2xl"
              data-testid="card-add-bill"
            >
              <CardContent className="flex h-[100px] items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <img
                    className="w-[39.77px] h-12"
                    alt="Add bill icon"
                    src="/figmaAssets/container-1.svg"
                  />
                  <div className="flex flex-col">
                    <h3 className="font-normal text-neutral-950 text-lg tracking-[-0.44px] leading-7">
                      Add Bill
                    </h3>
                    <p className="font-medium text-[#354152] text-sm tracking-[-0.15px] leading-5">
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

      <BottomNav />
    </div>
  );
};
