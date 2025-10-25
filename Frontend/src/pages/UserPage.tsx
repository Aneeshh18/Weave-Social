import UserHeader from "@/components/UserHeader";
import UserPost from "@/components/UserPost";

const UserPage = () => {
  return (
    <>
      <UserHeader />
      <UserPost
        likes={2200}
        replies={880}
        postImg={"/post1.png"}
        postTitle={"Let;s talk tech"}
      />
      <UserPost
        likes={5000}
        replies={1080}
        postImg={"/post3.png"}
        postTitle={"AI is the future"}
      />
      <UserPost
        likes={60}
        replies={10}
        postImg={"/post1.png"}
        postTitle={"Connecting people worldwide"}
      />
    </>
  );
};

export default UserPage;
