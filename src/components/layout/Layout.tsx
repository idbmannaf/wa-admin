import MenuList from "@/menu/MenuList";
import Header from "@/components/header/Header";
import ContextApiLayout from "@/context-api/ContextLayout";

export default function Layout() {
  return (
    <ContextApiLayout>
      <Header />
      <MenuList />
    </ContextApiLayout>
  );
}
