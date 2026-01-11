import Image from "next/image";
// import style from "./travel.module.css";
export const metadata = {
  title: "Far-away",
};

const Logo = () => {
  return (
    <div className="text-center tracking-wide rounded-xl bg-[#f4a226] font-['Monoton'] text-4xl font-light uppercase tracking-[-5px] py-5 my-2">
      <h1>💼 Far-Away 🌴</h1>
    </div>
  );
};
// ------------------------
// Adding items to the list
// ------------------------
const Form = () => {
  return (
    <div className="rounded-xl flex items-center justify-center fixed bottom-3 w-screen max-w-145 bg-white/20 py-5 px-5 backdrop-blur-2xl">
      <div>
        <h2 className="mb-4 text-amber-100 font-medium text-xl">
          📦 Add to packing list!
        </h2>
        <form className="flex items-center justify-center gap-2">
          <select className="rounded-2xl py-1 px-4 bg-white">
            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
              <option value={num} key={num}>
                {num}
              </option>
            ))}
          </select>
          <input
            className="rounded-2xl py-1 px-2 bg-white"
            type="text"
            placeholder="item..."
          />
          <button className="rounded-2xl py-1 px-4 bg-white">Add</button>
        </form>
      </div>
    </div>
  );
};
// ----------
// Items List
// ----------
const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Socks", quantity: 12, packed: false },
];
// --------------
// item component
// --------------
// const Item = ({ item }) => {
//   return <li>item.description</li>;
// };

// const PackingList = () => {
//   return (
//     <div className="my-2 rounded-xl bg-[#5a3e2b] text-[#ffebb3] px-4 py-10 grid grid-cols-6 gap-2">
//       {/* <div className="bg-white/60">hi</div>
//       <div className="bg-white/60">hi</div>
//       <div className="bg-white/60">hi</div> */}

//       <ul className="">
//         {initialItems.map((item) => (
//           <li key={item.id}>{item.quantity}</li>
//         ))}
//       </ul>
//       <ul className=" col-span-4">
//         {initialItems.map((item) => (
//           <li key={item.id}>{item.description} </li>
//         ))}
//       </ul>
//       <ul className="">
//         {initialItems.map((item) => (
//           <li className="text-center" key={item.id}>
//             {item.packed ? "✅" : "❌"}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

const PackingList = () => {
  return (
    <div className="my-2 rounded-xl bg-[#5a3e2b] text-[#ffebb3] px-4 py-10">
      <ul className="">
        <div className="mb-5 grid grid-cols-8 px-2 gap-2 pr-6 bg-[#ffebb3]/20 rounded-xl">
          <span>S.no</span>
          <span className="col-start-2">Qty</span>
          <span className="col-span-4 text-center">Description</span>
          <span className="col-start-8">Status</span>
        </div>
        {initialItems.map(({ id, description, quantity, packed }) => (
          <li key={id} className="grid grid-cols-8 gap-2 mb-1 pl-4 border-b">
            <span>{id}</span>
            <span>{quantity}</span>
            <span className="col-span-5">{description}</span>
            <span className="text-left">{packed ? "✅" : "❌"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Stats = () => {
  return (
    <footer className=" my-2 rounded-xl bg-[#76c7ad] text-center font-bold py-[3.2rem]">
      <h2>Status</h2>
    </footer>
  );
};
const FarAway = () => {
  return (
    <div className="relative mx-auto min-h-245 max-w-145 overflow-hidden">
      <div className="absolute inset-0 -z-1">
        <Image
          src="/far-away.jpg"
          fill
          quality={75}
          alt="background"
          priority
          className="object-cover opacity-80"
        />
      </div>
      <div className="pt-14 px-4 min-h-240 w-cover grid grid-rows-[auto_auto_1fr_auto] ">
        <Logo />
        <Stats />
        <PackingList />
      </div>
      <Form />
    </div>
  );
};

export default FarAway;
