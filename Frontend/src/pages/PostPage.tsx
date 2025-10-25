import { useState } from "react";
import Actions from "@/components/Actions";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Flex,
  Image,
  Text,
} from "@chakra-ui/react";
import { BsThreeDots } from "react-icons/bs";
import Comment from "@/components/Comment";

const PostPage = () => {
  const [liked, setLiked] = useState(false);

  return (
    <>
      <Flex
        direction="column"
        align="flex-start"
        w="full"
        maxW="600px"
        mx="auto"
        px={4}
      >
        <Flex justify="space-between" align="center" w="full">
          <Flex align="center" gap={3}>
            <Avatar src="/zuck-avatar.png" size="md" name="Mark Zuckerberg" />
            <Flex align="center" gap={1}>
              <Text fontSize="sm" fontWeight="bold">
                Mark Zuckerberg
              </Text>
              <Image src="/verified.png" w={4} h={4} />
            </Flex>
          </Flex>

          <Flex align="center" gap={2}>
            <Text fontSize="xs" color="gray.light">
              1d
            </Text>
            <BsThreeDots />
          </Flex>
        </Flex>

        <Box mt={3} pl={12} w="full">
          <Text mb={3} textAlign="left">
            Let's talk about Weave Social.
          </Text>

          <Box
            borderRadius={6}
            overflow="hidden"
            border="1px solid"
            borderColor="gray.light"
            w="full"
          >
            <Image src="/post1.png" w="full" />
          </Box>

          <Flex gap={3} my={3}>
            <Actions liked={liked} setLiked={setLiked} />
          </Flex>

          <Flex gap={2} align="center">
            <Text fontSize="sm" color="gray.light">
              238 replies
            </Text>
            <Box w={0.5} h={0.5} borderRadius="full" bg="gray.light" />
            <Text color="gray.light" fontSize="md">
              {200 + (liked ? 1 : 0)} likes
            </Text>
          </Flex>
        </Box>

        <Divider my={4} />

        <Flex justify="space-between" align="center" w="full">
          <Flex gap={2} align="center">
            <Text fontSize="2xl">👋</Text>
            <Text color="gray.light">Get the app to like, reply and post.</Text>
          </Flex>
          <Button>Get</Button>
        </Flex>
      </Flex>

      <Divider my={4} />

      <Comment
        reply={{
          username: "john_doe",
          userProfilePic: "/avatar1.png",
          text: "Great post! Really makes you think about the future of social media.",
        }}
      />
    </>
  );
};

export default PostPage;
