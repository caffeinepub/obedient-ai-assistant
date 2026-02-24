import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Message = {
    role : {
      #user;
      #assistant;
    };
    content : Text;
  };

  let conversationHistory = List.empty<Message>();

  public shared ({ caller }) func addUserMessage(content : Text) : async () {
    let message : Message = {
      role = #user;
      content;
    };
    conversationHistory.add(message);
  };

  public query ({ caller }) func getConversationHistory() : async [Message] {
    conversationHistory.toArray();
  };

  public shared ({ caller }) func addAssistantMessage(content : Text) : async () {
    let message : Message = {
      role = #assistant;
      content;
    };
    conversationHistory.add(message);
  };

  public shared ({ caller }) func clearConversation() : async () {
    conversationHistory.clear();
    Runtime.trap("Conversation has been cleared.");
  };
};
