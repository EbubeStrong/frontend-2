import PageBreadcrumb from "@/components/Layout/PageBreadcrumb";


function PaymentContent() {
    return (
        <section className="px-15 pb-14">
            <div className="sticky top-0 z-10 bg-white">
                <PageBreadcrumb items={[{ label: "Profile" }, { label: "Payment Methods" }]} className="ml-[-13px]" />
            </div>

            <h1 className="font-bricolage-grotesque text-[36px] font-bold text-primary-blue-500">Payment Methods</h1>
        </section>

    );
}

export default PaymentContent;
